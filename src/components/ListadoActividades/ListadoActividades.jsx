import React, { useState , useEffect } from "react";
import './ListadoActividades.css';
import {useUserAuth} from '../../context/UserAuthContext';
import { collection, query, getDoc, getDocs, where, doc } from "firebase/firestore";
import { Link, useParams , useNavigate} from "react-router-dom";
import db from '../../firebase';
import ModalCodigo from "../ModalCodigo/ModalCodigo";
import ModalNombre from "../ModalNombre/ModalNombre"
import ModalAnexos from "../ModalAnexos/ModalAnexos"
import PdfGeneratorButton from "../PdfGeneratorButton/PdfGeneratorButton";
import DescargaAnexosButtonSimple from "../DescargaAnexosButtonSimple/DescargaAnexosButtonSimple";
import SubirFichasButton from "../SubirFichasButton/SubirFichasButton";
import ExcelJS from 'exceljs';
//import * as XLSX from 'xlsx';



function ListadoActividades({nivelUsuarioS,user,REG,YEAR,fichas,setFichas, loading,codigosPlan, enCurso,aniosUnicos,hayCiapat,hayExternas, hayFichaIncompleta}) {

    console.log("print listadoactividades") 
    console.log(REG)
    console.log (nivelUsuarioS)
    console.log (nivelUsuarioS?.userUID)
    console.log (fichas)
    console.log("print listadoactividades USER")
    console.log(user)
    console.log(user.uid)
    
    const {OISSCentro, arrayToCsv, download, filtrarPorAnio, generarObjetosNuevosCSV,obtenerCodigoPais,arrActividadesCVS} = useUserAuth()

    //const fichasFiltradas = filtrarPorAnio(fichas, YEAR)
    //console.log("Fichas filtradas")
    //console.log(fichasFiltradas)
    //////MODAL/////
    const [verModal, setVermodal] = useState(false)
    const [verModalNombre, setVermodalNombre] = useState(false)
    const [verModalAnexos, setVermodalAnexos] = useState(false)
    const [modaltipo, setModaltipo] = useState()
    const [fichaModal, setfichaModal] = useState()
    const [filtroFechaFin, setFiltroFechaFin] = useState("");

    const fechaMinimaValida = `${YEAR}-01-01`;
    const fechaMaximaValida = `${YEAR}-12-31`;

    const handleAsignar = (ficha,tipo)=> {
        //alert("asignar "+id+"-"+creado+" - "+string+" - "+tipo)
        setModaltipo(tipo)
        setfichaModal(ficha)
        setVermodal(true)
    }

    const handleNombre = (ficha,tipo)=> {
        //alert("asignar "+id+"-"+creado+" - "+string+" - "+tipo)
        setModaltipo(tipo)
        setfichaModal(ficha)
        setVermodalNombre(true)
    }

    const handleAnexos = (ficha)=> {
        console.log("anexos")
        console.log(ficha)
        setfichaModal(ficha)
        setVermodalAnexos(true)
    }


    function ultimoYearPop(array) {
        // Creamos una copia para no modificar el array original
        console.log("aniooooooooo: ")
        console.log(array)
        var lastAnio = array.length-1
        console.log("last aniooooo")
        console.log(array[lastAnio])
        //const copiaArray = array;
        //return copiaArray.pop();
        return array[lastAnio]
      }

    const obtenerIdentificadorVisual = (ficha) => {
    // 1. Verificamos si existe 'externa' y tiene contenido
    if (ficha.externa && ficha.externa.trim() !== "") {
        // Buscamos paréntesis al final que tengan 2 o más caracteres dentro
        // Ejemplo: "Algo (SG)" -> captura "SG"
        const match = ficha.externa.match(/\((.{2,})\)$/);
        if (match) return match[1]; 
    }
    // 2. Si no hay externa o no cumple, usamos el primer carácter del tipo
    return ficha.tipo ? ficha.tipo[0] : '';
};


// ============================================================
// 1. Filtro por fecha de fin (el que ya tenías)
// ============================================================
const fichasVisiblesSegunFiltro = fichas.filter((ficha) => {
    if (!filtroFechaFin) return true;
    const fechaFicha = new Date(ficha.fechafinal);
    const fechaLimite = new Date(filtroFechaFin);
    return fechaFicha < fechaLimite;
});

// ============================================================
// 2. Filtro por duplicados de CodContable (NUEVO)
//    Solo actúa sobre las que ya pasaron el filtro de fecha
// ============================================================

// Contar cuántas veces aparece cada CodContable (ignorando "S/C")
const conteoGlobalCodContable = fichasVisiblesSegunFiltro.reduce((acc, ficha) => {
    if (ficha.CodContable && ficha.CodContable !== "S/C") {
        acc[ficha.CodContable] = (acc[ficha.CodContable] || 0) + 1;
    }
    return acc;
}, {});

// Filtrar: si un CodContable está duplicado, solo conservar las fichas cuyo año de fin === YEAR
const fichasVisiblesFiltradas = fichasVisiblesSegunFiltro.filter((ficha) => {
    const esDuplicado =
        ficha.CodContable &&
        ficha.CodContable !== "S/C" &&
        conteoGlobalCodContable[ficha.CodContable] > 1;

    if (!esDuplicado) return true;

    const anioFinal = new Date(ficha.fechafinal).getFullYear();
    return anioFinal === Number(YEAR);
});



  // ============================================================      
  // 3. Modificamos fichasFinales para que use fichasVisiblesSegunFiltro en lugar de fichas
// ============================================================
const fichasFinales = codigosPlan.map((cod) => {
    // Aquí cambiamos 'fichas.filter' por 'fichasVisiblesSegunFiltro.filter'
    const fichasElegidas = fichasVisiblesFiltradas.filter((ficha) => {
        return ficha.CodPlanEstratégico === cod.cod;
    });

        if (fichasElegidas.length > 0) {

                const handDuplicate = (valor)=>{
                    let veces = 0;
                    for (const objeto of fichasElegidas) {
                        if (objeto.CodContable === valor) {
                        veces++;
                        }
                        }
                    console.log(veces)  
                    return veces                 
                }
        


        return (
        <div className="listado">
           <div className="no-cortar">
            <h3 className="apartado mt-20 mb-5 mt-5 fw300" >{cod.cod} {cod.desc}</h3>
                <div className="headRow">
                        <span className='estado'>Código</span>
                        <span className='titulo'>Título de la actividad</span>
                        <span className='auto'>Autor</span>
                        <span className='editor1'>Editor</span>
                        <span className='fecha'>Inicio/Fin</span>
                        <span className='accion'></span>
                </div>
                
                    {fichasElegidas?.map((ficha) => (
                    <>   
                        <div 
                            key={ficha.creado} 
                            className={`no-cortar bt fileRow ${ 
                                ficha.tipoFicha === "encurso" || ultimoYearPop(ficha.período) > YEAR 
                                    ? "yellow" 
                                    : REG == "CRCS" && ficha.organizadorDetalle == "CIAPAT-AR" 
                                        ? "lightGreen" 
                                        : ficha.externa !== "" && ficha.externa !== undefined && "LightBlue"
                            }`} 
                        >
                            <span className="estado hov" >
                                {ficha.CodContable != "S/C" 
                                    ? <div onClick={((nivelUsuarioS.nivel == 1 && REG == nivelUsuarioS.region) || nivelUsuarioS.administrador || ficha.creador[1] == nivelUsuarioS.userUID) ? ()=>handleAsignar(ficha,"cambiarcodigo"): ()=>{}}>
                                        <p className={`${handDuplicate(ficha.CodContable) > 1 && "pink fl"}`}>{ficha.CodContable}</p>
                                    </div> 
                                    : <div className={`badjeRow black ${nivelUsuarioS.nivel == 1 && "hov"}`} onClick={((nivelUsuarioS.nivel == 1 && REG == nivelUsuarioS.region) || nivelUsuarioS.administrador || ficha.creador[1] == nivelUsuarioS.userUID) ? ()=>handleAsignar(ficha,"codigocontable"): ()=>{}}>
                                        sin asignar
                                    </div>
                                }
                            </span>

                            <span className='titulo'>
                                {ficha.titulo} 
                                {(ficha.CodContable !== "S/C") && 
                                    <span 
                                        className={`badjeRow hov ${ficha.nombreCorto ? "transGreen" : "green"}`} 
                                        /* AQUÍ ESTÁ EL CAMBIO REFORMULADO */
                                        title={ficha.nombreCorto ? (
                                            `${ficha.CodContable.slice(0, -1)}_${obtenerIdentificadorVisual(ficha)}_${ficha.nombreCorto}${obtenerCodigoPais(ficha.país) !== "ERRor" ? '_' + obtenerCodigoPais(ficha.país) : ''}`
                                        ) : null} 
                                        onClick={((nivelUsuarioS?.nivel == 1 && REG === nivelUsuarioS?.region) || nivelUsuarioS?.administrador || ficha?.creador?.[1] === nivelUsuarioS?.userUID)
                                            ? !ficha?.nombreCorto
                                                ? () => handleNombre(ficha, "nombreCorto")
                                                : () => handleNombre(ficha, "cambiarNombre")
                                            : undefined
                                        }
                                    >
                                        NC
                                    </span>
                                }
                            </span>

                            <span className='auto'>{ficha.creador[0]}</span>
                            <span className='editor1'>{ficha.editor[0]}</span>
                            <span className='fecha'>
                                <p>{timestampToDate(ficha.fechainicio)}</p>  
                                {timestampToDate(ficha.fechafinal) != timestampToDate(ficha.fechainicio) && <p>{timestampToDate(ficha.fechafinal)}</p>}
                            </span>
                            
                            <span className='revisar remains'>
                                <div className={`revisarDiv ${ficha.descripción === "FICHA CON POCA INFORMACIÓN" || ficha.descripción === "-" ? 'redBack' : ''}`}>
                                    <i 
                                        className="fa-solid fa-paperclip hov" 
                                        title="anexos" 
                                        onClick={() => {handleAnexos(ficha)}}
                                    />
                                    <Link to={`/ficha/${REG}/${ficha.id}-${ficha.creado}`}>
                                        <button className='buttonRow mr-5'>ver</button>
                                    </Link>
                                    
                                    { ((nivelUsuarioS.nivel == 1 && REG == nivelUsuarioS.region) || nivelUsuarioS.administrador || ficha.creador[1] == nivelUsuarioS.userUID) &&
                                        <Link to={`/control/${REG}/${ficha.id}-${ficha.creado}`}>
                                            <button className='buttonRow mr-5'>editar</button>
                                        </Link>
                                    }
                                    
                                    { ((nivelUsuarioS.nivel == 1 && REG == nivelUsuarioS.region) || nivelUsuarioS.administrador || ficha.creador[1] == nivelUsuarioS.userUID) &&
                                        <button className='buttonRow pink mr-5' onClick={() => {handleAsignar(ficha,"eliminar")}}>
                                            eliminar
                                        </button>
                                    }
                                </div>
                            </span>
                        </div>
                    </>
                ))}
               </div>
            <div className="mb-10 "/>
                
        </div>
        );}

        return null; // Importante retornar algo si no hay fichas   
    });

function timestampToDate(timestamp) {
        const date = new Date(timestamp) 
        // Format the date string in the desired format.
        let day = date.getDate()
        let month = date.getMonth();
        month = (month + 1)
        let year = date.getFullYear();

        if (day < 10) {
            day = '0' + day;
        }
        
        if (month < 10) {
            month = `0${month}`;
        }
        
        let formattedDate = `${day}-${month}-${year}`;
       // 23-07-2022

        return formattedDate
}



   const arrActividades2 = [
    { label: "OE", key: "OE" },
    { label: "Código contable", key: "Código contable" },
    { label: "Cod Act", key: "Cod Act" },
    { label: "Nombre Corto", key: "Nombre Corto" },
    { label: "Nombre Completo", key: "Nombre Completo" },
    { label: "Financiación", key: "Financiación" },
    { label: "Tipología", key: "Tipología" },
    { label: "Subtipo", key: "Subtipo" },
    { label: "Formato", key: "Formato" },
    { label: "Fecha Inicio", key: "Fecha Inicio" },
    { label: "Fecha Fin", key: "Fecha Fin" },
    { label: "Localidad Realización", key: "Localidad Realización"},
    { label: "País Realización", key: "País Realización"},
    { label: "Organiza", key: "Organiza"},
    { label: "Cofinancia", key: "Cofinancia" },
    { label: "Total Ponentes", key: "Total Ponentes" },
    { label: "Ponentes Mujeres", key: "Ponentes Mujeres" },
    { label: "Ponentes Hombres", key: "Ponentes Hombres" },
    { label: "Total Participantes", key: "Total Participantes" },
    { label: "Participantes Mujeres", key: "Participantes Mujeres" },
    { label: "Participantes Hombres", key: "Participantes Hombres" },
    { label: "Nº visualizaciones en streaming", key: "Nº visualizaciones en streaming" },
    { label: "Visualizaciones vídeos (a final de año)", key: "Visualizaciones vídeos (a final de año)" },
    { label: "Descargas", key: "Descargas" },
    { label: "Enlace ficha", key: "Enlace ficha" },
    { label: "Anexo", key: "Anexo" },
    { label: "Editor", key: "Editor" },
    { label: "Fecha edición", key: "Fecha edición" },
   ];


   const arrActivCVS = [
    { label: "Nombre Corto", key: "Nombre Corto" },
    { label: "Título", key: "Título" }, 
    { label: "OE", key: "OE" },
    { label: "Código contable", key: "Código contable" },
    { label: "Cod Archivo", key: "Cod Archivo" },
    { label: "Nombre Completo", key: "Nombre Completo" },
    { label: "Financiación", key: "Financiación" },
    { label: "Tipología", key: "Tipología" },
    { label: "Subtipo", key: "Subtipo" },
    { label: "Formato", key: "Formato" },
    { label: "Fecha Inicio", key: "Fecha Inicio" },
    { label: "Fecha Fin", key: "Fecha Fin" },
    { label: "Localidad Realización", key: "Localidad Realización" },
    { label: "País Realización", key: "País Realización" },
    { label: "Organiza OISS", key: "Organiza OISS" },
    { label: "Organiza otro", key: "Organiza otro" },
    { label: "Apoyo organizador", key: "Apoyo organizador" },
    { label: "Cofinancia", key: "Cofinancia" },
    { label: "Total Ponentes", key: "Total Ponentes" },
    { label: "Ponentes Mujeres", key: "Ponentes Mujeres" },
    { label: "Ponentes Hombres", key: "Ponentes Hombres" },
    { label: "Ponentes Otros", key: "Ponentes Otros" },
    { label: "Total Participantes", key: "Total Participantes" },
    { label: "Participantes Mujeres", key: "Participantes Mujeres" },
    { label: "Participantes Hombres", key: "Participantes Hombres" },
    { label: "Participantes Otros", key: "Participantes Otros" },
    { label: "Nº visualizaciones en streaming", key: "Nº visualizaciones en streaming" },
    { label: "Visualizaciones vídeos (a final de año)", key: "Visualizaciones vídeos (a final de año)" },
    { label: "Descargas", key: "Descargas" },
    { label: "Enlace ficha", key: "Enlace ficha" },
    { label: "Anexo", key: "Anexo" },
    { label: "Editor", key: "Editor" },
    { label: "Fecha edición", key: "Fecha edición" },
    { label: "Enlace actividad", key: "Enlace actividad" },
    { label: "Externa", key: "Externa" },
    { label: "Enfoque", key: "Enfoque" },
    { label: "Descripción", key: "Descripción" },
    { label: "Destinatarios", key: "Destinatarios" }, 
    { label: "Fuentes", key: "Fuentes" }, 
    { label: "ID", key: "ID" },   
   ]; 



   const generateCSV=(header, data, filename)=>{

    const objetosPublicados = data.filter(objeto => objeto.tipoFicha === "publicada");
    data=generarObjetosNuevosCSV(objetosPublicados)
    console.log("data para csv - generarObjetosNuevosCSV")
    console.log(data)
    /*const csvData=arrayToCsv(header,data);
    download(csvData,filename);*/
    descargarExcelCompleto(data, 'reporte_actividades')
    }; 


    /**
     * Convierte un fragmento de texto HTML en un arreglo de segmentos "richText"
     * compatibles con ExcelJS, preservando estilos parciales (negrita, cursiva,
     * subrayado), saltos de línea y listas con viñetas dentro de una misma celda.
     * Si el HTML no puede parsearse correctamente, aplica un fallback a texto plano.
     */
    function htmlToRichTextRuns(htmlString) {
    if (!htmlString || typeof htmlString !== 'string') return [];

    const parser = new DOMParser();
    const doc = parser.parseFromString(`<div>${htmlString}</div>`, 'text/html');
    const root = doc.body.firstElementChild;
    const runs = [];

    // Función auxiliar para crear un fragmento con fuente completa
    const createRun = (text, style = {}) => ({
    text: text,
    font: {
        name: 'Calibri',          // Fuente base
        size: style.size || 11,   // Tamaño base
        color: { argb: 'FF000000' }, // Negro
        bold: style.bold || false,
        italic: style.italic || false,
        underline: style.underline || false,
    }
    });

    // Recorrido recursivo
    const walk = (node, inheritedStyle = {}) => {
        if (node.nodeType === Node.TEXT_NODE) {
            const text = node.textContent.replace(/[\r\n]+/g, ' ');
            if (text.trim()) {
                runs.push(createRun(text, inheritedStyle));
            }
            return;
        }

        if (node.nodeType !== Node.ELEMENT_NODE) return;

        const tag = node.tagName.toLowerCase();
        const currentStyle = { ...inheritedStyle };

        if (tag === 'strong' || tag === 'b') currentStyle.bold = true;
        if (tag === 'em' || tag === 'i') currentStyle.italic = true;
        if (tag === 'u') currentStyle.underline = true;
        if (tag === 'h1') currentStyle.size = 18;
        if (tag === 'h2') currentStyle.size = 16;
        if (tag === 'h3') currentStyle.size = 14;

        // 👇 CASO ESPECIAL: <p><br></p> → un espacio + un salto de línea
        if (tag === 'p') {
            const hijos = Array.from(node.childNodes);
            const soloTieneBr = hijos.length === 1 && hijos[0].nodeType === Node.ELEMENT_NODE && hijos[0].tagName.toLowerCase() === 'br';
            if (soloTieneBr) {
                runs.push(createRun(' ', currentStyle));
                runs.push(createRun('\n', currentStyle));
                return;
            }
        }

        if (tag === 'br') {
            runs.push(createRun('\n', currentStyle));
            return;
        }

        if (tag === 'li') {
            runs.push(createRun('• ', currentStyle));
            Array.from(node.childNodes).forEach(child => walk(child, currentStyle));
            runs.push(createRun('\n', currentStyle));
            return;
        }

        Array.from(node.childNodes).forEach(child => walk(child, currentStyle));

        if (['p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6'].includes(tag)) {
            runs.push(createRun('\n', currentStyle));
        }
    };

    Array.from(root.childNodes).forEach(child => walk(child));

    // Quitar el último salto de línea si existe (opcional)
    if (runs.length > 0 && runs[runs.length - 1].text === '\n') {
        runs.pop();
    }

    return runs;
    }


    /**
     * Determina de forma rápida si un valor es un string que contiene
     * etiquetas HTML habituales de texto enriquecido o listas.
     */
    const esStringHtml = (valor) => {
    if (typeof valor !== 'string') return false;
    return /<(p|div|br|strong|b|em|i|u|ul|ol|li|h[1-6])\b[^>]*>/i.test(valor);
    };


    /**
     * Construye y descarga el archivo .xlsx utilizando ExcelJS.
     * Mantiene los campos comunes del objeto tal como vienen, une arreglos con comas
     * y convierte los campos con HTML en objetos { richText } con ajuste de texto (wrapText).
     */
    const descargarExcelCompleto = async (datos, nombreArchivo = 'actividades') => {
    try {
        if (!Array.isArray(datos) || datos.length === 0) {
        console.warn('No hay datos para exportar a Excel');
        return;
        }

        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Datos');

        const columnasKeys = Object.keys(datos[0]);
        const columnasLargas = ['descripcion', 'descripción', 'comentarios', 'observaciones'];

        // Normaliza cada fila y transforma únicamente las celdas con HTML a formato richText
        const filasPreparadas = datos.map((objeto) => {
        const fila = {};
        for (const key of columnasKeys) {
            const valor = objeto[key];
            if (valor === null || valor === undefined) {
            fila[key] = '';
            } else if (Array.isArray(valor)) {
            fila[key] = valor.join(', ');
            } else if (esStringHtml(valor)) {
            const runs = htmlToRichTextRuns(valor);
            fila[key] = runs.length > 0 ? { richText: runs } : '';
            } else {
            fila[key] = valor;
            }
        }
        return fila;
        });

        // Calcula un ancho estimado por columna tomando el encabezado y el contenido más largo
        worksheet.columns = columnasKeys.map((col) => {
        const maxLength = Math.max(
            col.length,
            ...filasPreparadas.map((fila) => {
            const val = fila[col];
            if (val && typeof val === 'object' && Array.isArray(val.richText)) {
                const plain = val.richText.map((r) => r.text).join('');
                const lineas = plain.split('\n');
                return Math.max(...lineas.map((l) => l.length), 0);
            }
            return val !== undefined && val !== null ? String(val).length : 0;
            })
        );

        if (columnasLargas.includes(col.toLowerCase())) {
            return {
            header: col,
            key: col,
            width: Math.min(Math.max(maxLength, 30), 80),
            };
        }

        return {
            header: col,
            key: col,
            width: Math.min(Math.max(maxLength + 2, 10), 50),
        };
        });

        // Resalta la fila de encabezados en negrita
        worksheet.getRow(1).font = { bold: true };

        // Inserta las filas y activa wrapText en celdas enriquecidas o multilínea
        filasPreparadas.forEach((filaData) => {
        const row = worksheet.addRow(filaData);

        columnasKeys.forEach((colKey) => {
            const cell = row.getCell(colKey);
            const val = filaData[colKey];

            // 👇 AGREGA EL LOG AQUÍ!
            console.log('Valor a asignar:', JSON.stringify(val, null, 2).substring(0, 200));

            if (val && typeof val === 'object' && Array.isArray(val.richText)) {
            cell.alignment = { wrapText: true, vertical: 'top' };
            } else if (typeof val === 'string' && val.includes('\n')) {
            cell.alignment = { wrapText: true, vertical: 'top' };
            } else {
            cell.alignment = { vertical: 'top' };
            }
        });
        });

        // Genera el binario .xlsx en memoria y dispara la descarga en el navegador
        const buffer = await workbook.xlsx.writeBuffer();
        const blob = new Blob([buffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `${nombreArchivo}.xlsx`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        URL.revokeObjectURL(url);

        console.log(`✅ Excel descargado: ${datos.length} registros`);
    } catch (error) {
        console.error('❌ Error:', error);
    }
    };
    

  return (
    <>
    {verModal && <ModalCodigo modaltipo = {modaltipo} setVermodal = {setVermodal} fichaModal = {fichaModal} fichas = {fichas} setFichas={setFichas} REG ={REG} user={user} setModaltipo={setModaltipo} />}

    {verModalNombre && <ModalNombre modaltipo = {modaltipo} setVermodalNombre = {setVermodalNombre} fichaModal = {fichaModal} fichas = {fichas} REG ={REG} user={user} setModaltipo={setModaltipo} />}

    {verModalAnexos && <ModalAnexos setVermodalAnexos = {setVermodalAnexos} fichaModal = {fichaModal} REG ={REG} nivelUsuarioS = {nivelUsuarioS}/>}

    <h2 className="mb-10 fw300">Listado de Actividades {OISSCentro[REG]} {YEAR}</h2>
    <div className="panel-header fijo-menu mt-5">
            <Link to={`/panel`}><div class="buttonNew ml-0"><i class="fa-solid fa-arrow-left"></i></div></Link>
            <Link to={`/nuevaficha/${REG}`}><div class="buttonNew ml-0">nueva ficha</div></Link>
        {fichas.length > 0 &&
            <>
            <Link to={`/cuadro/${YEAR}/${REG}`}><div class="buttonNew ml-0">cuadro'{YEAR.slice(-2)}</div></Link>
            <Link to={`/stats/${YEAR}/${REG}`}><div class="buttonNew ml-0">estadísticas'{YEAR.slice(-2)}</div></Link>
            </>
        }

        {aniosUnicos.map((anio) =>{
                if (anio != YEAR) {
               return <Link key={anio} to={`/actividades/${anio}/${REG}`}><div class="buttonNew ml-0">{anio}</div></Link>
            }
            })
            }

            
            <h2 className="mb-10 fw300">Listado de Actividades {OISSCentro[REG]} {YEAR}</h2>
            <div className="labels">
                {hayCiapat && REG == "CRCS" &&
                        <>
                        <div id="square" className="greenBack"/> 
                        <p>Ciapat</p>   
                        </>
                }
                {enCurso &&
                        <>
                        <div id="square"/>    
                        <p>en curso/convenios</p>
                        </>
                }
                {hayExternas &&
                            <>
                            <div id="square" className='orangeBack'/>  
                            <p>externas</p> 
                            </>
                        }
                {hayFichaIncompleta &&
                            <>
                            <div id="square" className='redBack'/>  
                            <p>fechas o incompleta</p> 
                            </>
                    }
            </div>

         {/*FILTRO POR FECHA FIN*/}
          {fichas.length > 0 && (
            <div className="filter-section hovNot">
                <label>
                    <i className="fa-solid fa-filter mr-5"></i> 
                    Mostrar actividades cerradas antes del:
                </label>
                <input 
                    type="date" 
                    className="input-fecha-filtro"
                    // Límites dinámicos:
                    min={fechaMinimaValida}
                    max={fechaMaximaValida}
                    value={filtroFechaFin}
                    onChange={(e) => setFiltroFechaFin(e.target.value)}
                />
                {filtroFechaFin && (
                    <button className="btn-limpiar" onClick={() => setFiltroFechaFin("")}>
                        <i className="fa-solid fa-xmark mr-5"></i> Limpiar
                    </button>
                )}
            </div>
            )}
       
    </div>



    <table id="">
    <thead>
        <tr>
        <td>
            <div class="header-space-cuadro">&nbsp;</div>
        </td>
        </tr>
    </thead>
    <tbody>
        <tr>
        <td>

        {/*INICIA CONTENIDO CUADRO//////////////////////////////////////////+*/}
        <div className="encabezadoListadoPrint">
        <h2 className="mb-10 fw300">Listado de Actividades {OISSCentro[REG]} {YEAR}</h2>
            <div className="labels">
                {hayCiapat && REG == "CRCS" &&
                        <>
                        <div id="square" className="greenBack"/> 
                        <p>Ciapat</p>   
                        </>
                }
                {enCurso &&
                        <>
                        <div id="square"/>    
                        <p>en curso/convenios</p>
                        </>
                }
                {hayExternas &&
                            <>
                            <div id="square" className='orangeBack'/>  
                            <p>externas</p> 
                            </>
                        }
                {hayFichaIncompleta &&
                            <>
                            <div id="square" className='redBack'/>  
                            <p>fechas o incompleta</p> 
                            </>
                    }
            </div>

        </div>
        <div className="subidaTop"></div>
        {fichasFinales}
        <span class="page-number"></span>
        {/*FINAL CONTENIDO CUADRO//////////////////////////////////////////+*/} 
    </td>
    </tr>
    </tbody>
    <tfoot>
        <tr>
        <td>
            <div class="footer-space-cuadro">&nbsp;</div>
        </td>
        </tr>
    </tfoot>
    </table>
    <div className="mb-10 botoneraFlex">
        { (nivelUsuarioS.administrador || nivelUsuarioS.nivel == 1)  && fichas.length > 0 &&
        <button className="mr-5 filter-section" onClick={()=>generateCSV(arrActivCVS, fichas, "fichasCSV")}>Bajar .XLS para Secretaria</button>
            }
        
        {/* (nivelUsuarioS.administrador)  && fichas.length > 0 &&
        <button className="mr-5" onClick={()=>generarObjetosNuevosCSV(fichas)}>Probar Generar Objeto Nuevo</button>
        */}

        { (nivelUsuarioS.administrador || nivelUsuarioS.nivel == 1)  && fichas.length > 0 &&
        <div className="mr-5">
        <PdfGeneratorButton 
            recuperos={fichasVisiblesSegunFiltro}
            YEAR={YEAR}
            REG={REG}
        />
        </div>
        }

        { (nivelUsuarioS.administrador || nivelUsuarioS.nivel == 1)  && fichas.length > 0 &&
        <div className="mr-5">
        <DescargaAnexosButtonSimple 
            fichas={fichasVisiblesSegunFiltro}
        />
        </div>
        }

        { (nivelUsuarioS.administrador || nivelUsuarioS.nivel == 1)  && fichas.length > 0 &&
        <SubirFichasButton user={user}/>
        }
        
    </div>

    {fichas.length == 0 &&
    <>

        <div className="sinFichas">
            <h3>No se han subido fichas de actividades para el Centro o Delegación durante este período.</h3>
        </div>        
            
            <br />
            <br />
            <br />
            <br />
            { (nivelUsuarioS.administrador || nivelUsuarioS.nivel == 1) &&
            <SubirFichasButton user={user}/>
            }
     </>
    }
    </>
  ) 
}

export default ListadoActividades
