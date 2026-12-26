import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
  AlignmentType,
  VerticalAlign,
  ShadingType,
  Header,
  Footer,
  PageNumber,
  ImageRun,
  convertMillimetersToTwip,
} from "docx";
import { saveAs } from "file-saver";

// Paleta de colores idéntica a FichaImpresión.css
const COLOR_AZUL_TITULO = "4472C4";
const COLOR_AZUL_ETIQUETA = "0070C0";
const COLOR_VERDE_SECCION = "BEE395";
const COLOR_CELESTE_FONDO = "DEEAF6";
const COLOR_NARANJA = "C86421";
const COLOR_BORDE = "E0E0E0"; // rgb(224, 224, 224)

const BORDE_FINO = {
  style: BorderStyle.SINGLE,
  size: 4, // 0.5pt
  color: COLOR_BORDE,
};

const BORDES_CELDA = {
  top: BORDE_FINO,
  bottom: BORDE_FINO,
  left: BORDE_FINO,
  right: BORDE_FINO,
};

// Convierte el HTML de descripción/externa a párrafos nativos de Word
function htmlAParrafosWord(htmlString) {
  if (!htmlString) return [new Paragraph({ text: "" })];

  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlString, "text/html");
  const parrafos = [];

  function procesarNodos(nodos, estilos = {}) {
    let runs = [];
    nodos.forEach((nodo) => {
      if (nodo.nodeType === Node.TEXT_NODE) {
        const texto = nodo.textContent;
        if (texto) {
          runs.push(
            new TextRun({
              text: texto,
              font: "Arial",
              size: 20, // 10pt
              bold: estilos.bold || false,
              italics: estilos.italics || false,
              underline: estilos.underline ? {} : undefined,
            })
          );
        }
      } else if (nodo.nodeType === Node.ELEMENT_NODE) {
        const tag = nodo.tagName.toLowerCase();
        const nuevosEstilos = {
          bold: estilos.bold || tag === "strong" || tag === "b",
          italics: estilos.italics || tag === "em" || tag === "i",
          underline: estilos.underline || tag === "u",
        };
        if (tag === "br") {
          runs.push(new TextRun({ break: 1 }));
        } else {
          runs = runs.concat(procesarNodos(Array.from(nodo.childNodes), nuevosEstilos));
        }
      }
    });
    return runs;
  }

  const bloques = doc.body.querySelectorAll("p, li, div, h2, h3");
  if (bloques.length === 0) {
    parrafos.push(
      new Paragraph({
        children: procesarNodos(Array.from(doc.body.childNodes)),
        spacing: { after: 120 },
      })
    );
  } else {
    bloques.forEach((bloque) => {
      const esLista = bloque.tagName.toLowerCase() === "li";
      parrafos.push(
        new Paragraph({
          children: procesarNodos(Array.from(bloque.childNodes)),
          bullet: esLista ? { level: 0 } : undefined,
          spacing: { after: 120 },
        })
      );
    });
  }

  return parrafos.length > 0 ? parrafos : [new Paragraph({ text: "" })];
}

// Helper para crear celda estándar
function crearCelda(contenido, opciones = {}) {
  const {
    anchoPct,
    shading,
    colSpan,
    rowSpan,
    verticalAlign = VerticalAlign.CENTER,
    bordes = BORDES_CELDA,
  } = opciones;

  const children = Array.isArray(contenido)
    ? contenido
    : [
        new Paragraph({
          children: Array.isArray(contenido) ? contenido : [contenido],
          spacing: { before: 40, after: 40 },
        }),
      ];

  return new TableCell({
    width: anchoPct ? { size: anchoPct, type: WidthType.PERCENTAGE } : undefined,
    shading: shading ? { fill: shading, type: ShadingType.CLEAR } : undefined,
    columnSpan: colSpan,
    rowSpan: rowSpan,
    verticalAlign,
    borders: bordes,
    margins: {
      top: convertMillimetersToTwip(1.5),
      bottom: convertMillimetersToTwip(1.5),
      left: convertMillimetersToTwip(2.5),
      right: convertMillimetersToTwip(2.5),
    },
    children,
  });
}

// Helper para etiqueta de columna izquierda (.ficha-colPrincipal)
function celdaEtiqueta(texto, opciones = {}) {
  return crearCelda(
    new TextRun({
      text: texto,
      font: "Arial",
      size: 20, // 10pt
      bold: true,
      color: opciones.color || COLOR_AZUL_ETIQUETA,
    }),
    { anchoPct: 24, ...opciones }
  );
}

// Helper para texto normal
function textoNormal(texto, opciones = {}) {
  return new TextRun({
    text: texto || "",
    font: "Arial",
    size: opciones.size || 20,
    bold: opciones.bold || false,
    color: opciones.color || "000000",
  });
}

// Helper para checkbox visual
function checkItem(marcado, etiqueta) {
  return new Paragraph({
    children: [
      new TextRun({
        text: marcado ? "☑ " : "☐ ",
        font: "Segoe UI Symbol",
        size: 20,
      }),
      textoNormal(etiqueta),
    ],
    spacing: { before: 20, after: 20 },
  });
}

export async function generarFichaWord(recupero, { timestampToDate, obtenerCodigoPais }) {
  // 1. Cargar logo OISS desde /public/img/logochico.png
  let logoBuffer = null;
  try {
    const resp = await fetch("/img/logochico.png");
    logoBuffer = await resp.arrayBuffer();
  } catch (e) {
    console.warn("No se pudo cargar el logo OISS:", e);
  }

  // 2. Calcular nombre de archivo y código igual que en FichaImpresión.jsx
  const codPais = obtenerCodigoPais(recupero.país);
  const nombreArchivoHeader = recupero.nombreCorto
    ? codPais !== "ERRor"
      ? `${recupero.CodContable}_${recupero.tipo[0]}_${recupero.nombreCorto}_${codPais}`
      : `${recupero.CodContable}_${recupero.tipo[0]}_${recupero.nombreCorto}`
    : recupero.titulo;

  const codigoActividad = recupero.CodContable !== "S/C" ? recupero.CodContable : "sin asignar";

  // Arrays de selección
  const destinatarios = recupero.destinatarios || [];
  const enfoques = recupero.enfoque || [];
  const fuentes = recupero.fuentes || [];

  const listaDestinatariosIzq = [
    "Asesores/as",
    "Docentes academia",
    "Estudiantes",
    "Personal instituciones públicas",
    "Personal entidades sin ánimo de lucro",
    "Personal experto",
    "Personal OISS",
    "Personal organismos internacionales",
  ];

  const listaDestinatariosDer = [
    "Personal sector privado",
    "Público en general",
    "Representantes gubernamentales",
    "Representantes instituciones miembros de la OISS",
    "Representantes instituciones públicas",
    "Representantes organismos internacionales",
    "Representantes sector privado",
  ];

  // 3. Encabezado nativo repetible en todas las páginas (reemplaza .tablaHeader)
  const headerTabla = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      new TableRow({
        children: [
          crearCelda(
            new Paragraph({
              alignment: AlignmentType.RIGHT,
              children: [textoNormal("Nombre de archivo:", { size: 18 })],
            }),
            { anchoPct: 24 }
          ),
          crearCelda(
            new Paragraph({
              alignment: AlignmentType.RIGHT,
              children: [textoNormal(nombreArchivoHeader, { size: 18 })],
            }),
            { anchoPct: 62 }
          ),
          crearCelda(
            logoBuffer
              ? [
                  new Paragraph({
                    alignment: AlignmentType.CENTER,
                    children: [
                      new ImageRun({
                        data: logoBuffer,
                        transformation: { width: 55, height: 42 },
                      }),
                    ],
                  }),
                ]
              : [new Paragraph("")],
            {
              anchoPct: 14,
              rowSpan: 2,
              bordes: {
                top: { style: BorderStyle.NONE },
                bottom: { style: BorderStyle.NONE },
                left: BORDE_FINO,
                right: { style: BorderStyle.NONE },
              },
            }
          ),
        ],
      }),
      new TableRow({
        children: [
          crearCelda(
            new Paragraph({
              alignment: AlignmentType.RIGHT,
              children: [textoNormal("Código de actividad:", { size: 18 })],
            }),
            { anchoPct: 24 }
          ),
          crearCelda(
            new Paragraph({
              alignment: AlignmentType.RIGHT,
              children: [textoNormal(codigoActividad, { size: 18 })],
            }),
            { anchoPct: 62 }
          ),
        ],
      }),
    ],
  });

  // 4. Tabla principal - Sección 1: Información General
  const tipos = [
    { cod: "A", nombre: "Asesoramiento" },
    { cod: "C", nombre: "Comunicación" },
    { cod: "E", nombre: "Evento" },
    { cod: "F", nombre: "Formación" },
    { cod: "P", nombre: "Producto" },
  ];

  const filasTipologia = [
    new TableRow({
      children: [
        celdaEtiqueta("Tipología de la actividad organizada por la OISS:", {
          rowSpan: 6,
          shading: COLOR_CELESTE_FONDO,
        }),
        crearCelda(textoNormal("Código archivo"), { anchoPct: 10, shading: COLOR_CELESTE_FONDO }),
        crearCelda(textoNormal("Tipo"), { anchoPct: 28, shading: COLOR_CELESTE_FONDO }),
        crearCelda(textoNormal("Subtipo"), { anchoPct: 38, shading: COLOR_CELESTE_FONDO }),
      ],
    }),
    ...tipos.map(
      (t) =>
        new TableRow({
          children: [
            crearCelda(
              new Paragraph({ alignment: AlignmentType.CENTER, children: [textoNormal(t.cod)] }),
              { anchoPct: 10 }
            ),
            crearCelda([checkItem(recupero.tipo?.includes(t.nombre), t.nombre)], { anchoPct: 28 }),
            crearCelda(
              textoNormal(recupero.tipo == t.nombre ? recupero.subtipo : ""),
              { anchoPct: 38 }
            ),
          ],
        })
    ),
  ];

  const esOiss =
    recupero.tipo?.includes("OISS") ||
    (recupero.organizador === "OISS" && recupero.organizadorDetalle !== "");
  const esOtraEntidad =
    recupero.organizador === "Otra entidad (especifique)" ||
    (recupero?.organizadorOtro !== "" &&
      recupero?.organizadorOtro !== undefined &&
      recupero?.organizadorOtro !== null);

  const tablaSeccion1 = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      // Banner verde "1. Información General"
      new TableRow({
        children: [
          crearCelda(
            new Paragraph({
              alignment: AlignmentType.CENTER,
              children: [
                new TextRun({
                  text: "1. Información General",
                  font: "Arial",
                  size: 28, // 14pt
                  color: COLOR_AZUL_TITULO,
                }),
              ],
            }),
            { colSpan: 4, shading: COLOR_VERDE_SECCION }
          ),
        ],
      }),
      // Título de la actividad
      new TableRow({
        children: [
          celdaEtiqueta("Título de la actividad:"),
          crearCelda(textoNormal(recupero.titulo, { bold: true, size: 24 }), { colSpan: 3 }),
        ],
      }),
      // Tipología (6 filas)
      ...filasTipologia,
      // Actividad externa
      new TableRow({
        children: [
          celdaEtiqueta("Si nos invitan a una actividad externa (no organizada por la OISS):", {
            color: COLOR_NARANJA,
          }),
          crearCelda(htmlAParrafosWord(recupero.externa), { colSpan: 3 }),
        ],
      }),
      // Formato
      new TableRow({
        children: [
          celdaEtiqueta("Formato de la actividad:"),
          crearCelda(textoNormal(recupero.formato), { colSpan: 3 }),
        ],
      }),
      // Fechas
      new TableRow({
        children: [
          celdaEtiqueta("Fecha de inicio:"),
          crearCelda(textoNormal(timestampToDate(recupero.fechainicio)), { colSpan: 3 }),
        ],
      }),
      new TableRow({
        children: [
          celdaEtiqueta("Fecha fin:"),
          crearCelda(textoNormal(timestampToDate(recupero.fechafinal)), { colSpan: 3 }),
        ],
      }),
      // Lugar de realización (2 subfilas)
      new TableRow({
        children: [
          celdaEtiqueta("Lugar de realización en actividad presencial:", { rowSpan: 2 }),
          crearCelda(textoNormal("Localidad"), { anchoPct: 16 }),
          crearCelda(textoNormal(recupero.localidad), { colSpan: 2 }),
        ],
      }),
      new TableRow({
        children: [
          crearCelda(textoNormal("País"), { anchoPct: 16 }),
          crearCelda(textoNormal(recupero.país), { colSpan: 2 }),
        ],
      }),
      // Organizada por
      new TableRow({
        children: [
          celdaEtiqueta("Organizada por:", { rowSpan: 3, shading: COLOR_CELESTE_FONDO }),
          crearCelda([new Paragraph("")], { colSpan: 3, shading: COLOR_CELESTE_FONDO }),
        ],
      }),
      new TableRow({
        children: [
          crearCelda([checkItem(esOiss, "OISS")], { anchoPct: 28 }),
          crearCelda(
            [
              new Paragraph({
                children: [
                  textoNormal(
                    `Lidera: ${recupero.organizador === "OISS" ? recupero.organizadorDetalle || "" : ""}`
                  ),
                ],
              }),
              new Paragraph({
                children: [textoNormal(`Apoya: ${recupero.organizadorApoya || ""}`)],
              }),
            ],
            { colSpan: 2 }
          ),
        ],
      }),
      new TableRow({
        children: [
          crearCelda([checkItem(esOtraEntidad, "Otra entidad (especifique)")], { anchoPct: 28 }),
          crearCelda(
            textoNormal(
              recupero.organizadorOtro ||
                (recupero.organizador === "Otra entidad (especifique)"
                  ? recupero.organizadorDetalle
                  : "")
            ),
            { colSpan: 2 }
          ),
        ],
      }),
      // Co-financiadora
      new TableRow({
        children: [
          celdaEtiqueta("Entidad co-financiadora:"),
          crearCelda(textoNormal(recupero.cofinanciadora), { colSpan: 3 }),
        ],
      }),
      // Enlace web
      new TableRow({
        children: [
          celdaEtiqueta("Enlace web de la actividad:"),
          crearCelda(textoNormal(recupero.enlaceActividad), { colSpan: 3 }),
        ],
      }),
    ],
  });

  // 5. Tabla principal - Sección 2: Información complementaria
  const p = recupero.participantes || [0, 0, 0, 0];
  const pon = recupero.ponentes || [0, 0, 0, 0];

  const tablaSeccion2 = new Table({
    width: { size: 100, type: WidthType.PERCENTAGE },
    rows: [
      // Banner verde "2. Información complementaria"
      new TableRow({
        children: [
          crearCelda(
            new Paragraph({
              alignment: AlignmentType.CENTER,
              children: [
                new TextRun({
                  text: "2. Información complementaria",
                  font: "Arial",
                  size: 28,
                  color: COLOR_AZUL_TITULO,
                }),
              ],
            }),
            { colSpan: 3, shading: COLOR_VERDE_SECCION }
          ),
        ],
      }),
      // Público destinatario (2 columnas de checkboxes)
      new TableRow({
        children: [
          celdaEtiqueta("Público destinatario:"),
          crearCelda(
            listaDestinatariosIzq.map((item) => checkItem(destinatarios.includes(item), item)),
            { anchoPct: 38, verticalAlign: VerticalAlign.TOP }
          ),
          crearCelda(
            listaDestinatariosDer.map((item) => checkItem(destinatarios.includes(item), item)),
            { anchoPct: 38, verticalAlign: VerticalAlign.TOP }
          ),
        ],
      }),
      // Número de participantes (4 filas)
      new TableRow({
        children: [
          celdaEtiqueta("Número de participantes:", { rowSpan: 4 }),
          crearCelda(textoNormal("N.º total de participantes:"), { anchoPct: 38 }),
          crearCelda(textoNormal(p[3] == 0 ? "N/A" : String(p[3])), { anchoPct: 38 }),
        ],
      }),
      new TableRow({
        children: [
          crearCelda(textoNormal("N.º total de mujeres:")),
          crearCelda(textoNormal(p[3] == 0 ? "N/A" : String(p[0]))),
        ],
      }),
      new TableRow({
        children: [
          crearCelda(textoNormal("N.º total de hombres:")),
          crearCelda(textoNormal(p[3] == 0 ? "N/A" : String(p[1]))),
        ],
      }),
      new TableRow({
        children: [
          crearCelda(textoNormal("N.º total de otros:")),
          crearCelda(textoNormal(p[3] == 0 ? "N/A" : String(p[2]))),
        ],
      }),
      // Número de ponentes (4 filas)
      new TableRow({
        children: [
          celdaEtiqueta("Número de ponentes:", { rowSpan: 4 }),
          crearCelda(textoNormal("N.º total de ponentes:")),
          crearCelda(textoNormal(pon[3] == 0 ? "N/A" : String(pon[3]))),
        ],
      }),
      new TableRow({
        children: [
          crearCelda(textoNormal("N.º total de mujeres:")),
          crearCelda(textoNormal(pon[3] == 0 ? "N/A" : String(pon[0]))),
        ],
      }),
      new TableRow({
        children: [
          crearCelda(textoNormal("N.º total de hombres:")),
          crearCelda(textoNormal(pon[3] == 0 ? "N/A" : String(pon[1]))),
        ],
      }),
      new TableRow({
        children: [
          crearCelda(textoNormal("N.º total de otros:")),
          crearCelda(textoNormal(pon[3] == 0 ? "N/A" : String(pon[2]))),
        ],
      }),
      // Visualizaciones
      new TableRow({
        children: [
          celdaEtiqueta("Visualizaciones totales:"),
          crearCelda(
            textoNormal(recupero?.visualizaciones != 0 ? String(recupero.visualizaciones) : "N/A"),
            { colSpan: 2 }
          ),
        ],
      }),
      // Plan Estratégico
      new TableRow({
        children: [
          celdaEtiqueta("Contribución al Plan Estratégico 2024-2030 OISS:"),
          crearCelda(
            textoNormal(`${recupero.planEstratégico?.[0] || ""} - ${recupero.planEstratégico?.[1] || ""}`),
            { colSpan: 2 }
          ),
        ],
      }),
      // Enfoques transversales
      new TableRow({
        children: [
          celdaEtiqueta("Enfoques transversales:"),
          crearCelda(
            ["Enfoque de Género", "Espacio accesible", "Huella de carbono reducida"].map((e) =>
              checkItem(enfoques.includes(e), e)
            ),
            { colSpan: 2 }
          ),
        ],
      }),
      // Fuentes de verificación
      new TableRow({
        children: [
          celdaEtiqueta("Fuentes de verificación adjuntados:"),
          crearCelda(
            [
              "Encuestas",
              "Fotografías",
              "Informes",
              "Listado asistencia",
              "Material gráfico y/o impreso",
              "Nota de prensa",
              "Programa",
              "Vaciado de prensa",
            ].map((f) => checkItem(fuentes.includes(f), f)),
            { colSpan: 2 }
          ),
        ],
      }),
      // Descripción de la actividad realizada (permite salto de página limpio si es larga)
      new TableRow({
        cantSplit: false,
        children: [
          celdaEtiqueta("Descripción de la actividad realizada:", {
            verticalAlign: VerticalAlign.TOP,
          }),
          crearCelda(htmlAParrafosWord(recupero.descripción), {
            colSpan: 2,
            verticalAlign: VerticalAlign.TOP,
          }),
        ],
      }),
    ],
  });

  // 6. Armar documento A4 con márgenes y numeración de página
  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: convertMillimetersToTwip(15),
              bottom: convertMillimetersToTwip(15),
              left: convertMillimetersToTwip(15),
              right: convertMillimetersToTwip(15),
            },
          },
        },
        headers: {
          default: new Header({
            children: [headerTabla, new Paragraph({ text: "", spacing: { after: 120 } })],
          }),
        },
        footers: {
          default: new Footer({
            children: [
              new Paragraph({
                alignment: AlignmentType.RIGHT,
                children: [
                  textoNormal("Página ", { size: 16 }),
                  new TextRun({ children: [PageNumber.CURRENT], font: "Arial", size: 16 }),
                ],
              }),
            ],
          }),
        },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 100, after: 240 },
            children: [
              new TextRun({
                text: "Ficha de Actividad OISS",
                font: "Arial",
                size: 48, // 24pt
                color: COLOR_AZUL_TITULO,
              }),
            ],
          }),
          tablaSeccion1,
          new Paragraph({ text: "", spacing: { before: 200, after: 200 } }),
          tablaSeccion2,
        ],
      },
    ],
  });

  // 7. Generar y descargar archivo .docx
  const blob = await Packer.toBlob(doc);
  saveAs(blob, `${nombreArchivoHeader}.docx`);
}