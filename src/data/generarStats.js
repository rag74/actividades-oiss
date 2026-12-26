import { obtenerCodigoPais } from "./obtenerCodigoPais";

export function generarStats(fichas) {

    ////FUNCION PARA EXTRAER LLAVES/KEYS DE OBJETOS - entran fichas y string a buscar////
        function encontrarLlaves(fichas, llave) {
          // Crear un conjunto (Set) para almacenar los llaves únicas
          const llavesUnicas = new Set();
        
          // Iterar sobre los objetos y agregar las llaves al conjunto
          fichas.forEach(objeto => {
            llavesUnicas.add(objeto[llave]);
          });
        
          // Convertir el conjunto en un objeto y asignar el valor 0 a cada clave
          const llavesEncontradas = {};
          llavesUnicas.forEach(clave => {
            llavesEncontradas[clave] = 0;
          });
        
          console.log("Ver funcionamientos econtrar llaves")
          console.log("Llaves unicas:")
          console.log(llavesUnicas)
          console.log("Llaves encontradas:")
          console.log(llavesEncontradas)

          return llavesEncontradas;
      }


 
    const totalActividades = fichas.length;

    console.log(totalActividades)


     //////TOTAL PARTICIPANTES TODAS LAS ACTIVIDADES SEGUN CLASE
     function countAsistentes(fichas,clase){
        console.log(clase)

        let total = 0;
        let mujeres = 0;
        let hombres = 0;
        let otros = 0;

        for (const ficha of fichas) {
          total += ficha[clase][3];
          mujeres += ficha[clase][0];
          hombres += ficha[clase][1];
          otros += ficha[clase][2];
        }
      
        let numeros = {mujeres,hombres,otros,total}
        console.log("NUMEROS")
        console.log(numeros)
        return (numeros);
      };
      
      const totalAsistentes = countAsistentes(fichas,"participantes");
      const totalPonentes = countAsistentes(fichas,"ponentes");
      
      console.log("Total asistentes: "+totalAsistentes); 

      ///////TRES ACTIVIDADES CON + ASISTENCIA
      function countTresActividades(fichas) {
        const actividades = fichas.map((ficha) => ({
          nombre: ficha.titulo,
          participantes: ficha.participantes[3],
        }));
      
        const sortedActividades = actividades.sort((a, b) => b.participantes - a.participantes);
      
        const tresActividades = sortedActividades.slice(0, 3);
      
        return tresActividades;
      };
      
      const tresActividadesConMasAsistentes = countTresActividades(fichas);
      
      console.log("Tres actividades con mas asistentes:");
      console.log(tresActividadesConMasAsistentes);


  ///////////////TOTAL PARTICPANTES SUMADOS TRES ACTIVIDADES
  const tresActividades = tresActividadesConMasAsistentes;

  const totalParticipantes = tresActividades.reduce((total, actividad) => {
  return total + actividad.participantes;
  }, 0);

  console.log("Partcipantes de las tres actividades: "+totalParticipantes);


  ////// PORCENTAJES - DOS TIPOS (exacto, con solo 2 decimales)/////
  const porcentajes = tresActividadesConMasAsistentes.map((grupo) => {
    const porcentaje = (grupo.participantes / totalParticipantes) * 100;
    return porcentaje.toFixed(1);
  });
  console.log(porcentajes);

  const porcentajes2 = tresActividades.map((actividad) => {
    return (actividad.participantes / totalParticipantes) * 100;
  });

  console.log(porcentajes2);


  ////OBJETIVOS y RESULTADOS 

  const resultadosPorObjetivo = fichas.reduce((objetivos, ficha) => {
    const objetivo = ficha.CodPlanEstratégico.slice(0, 1);
   
    const objetivosVacío= {
      1:{OE:1,"R1.1": 0,"R1.2": 0,"R2.1": 0,"R3.1": 0,"R4.1": 0,"R4.2": 0,"R4.3": 0,"R5.1": 0,"R5.2": 0,"R1": 0,"R2": 0, Total: 0},
      2:{OE:2,"R1.1": 0,"R1.2": 0,"R2.1": 0,"R3.1": 0,"R4.1": 0,"R4.2": 0,"R4.3": 0,"R5.1": 0,"R5.2": 0,"R1": 0,"R2": 0, Total: 0},
      3:{OE:3,"R1.1": 0,"R1.2": 0,"R2.1": 0,"R3.1": 0,"R4.1": 0,"R4.2": 0,"R4.3": 0,"R5.1": 0,"R5.2": 0,"R1": 0,"R2": 0, Total: 0},
      4:{OE:4,"R1.1": 0,"R1.2": 0,"R2.1": 0,"R3.1": 0,"R4.1": 0,"R4.2": 0,"R4.3": 0,"R5.1": 0,"R5.2": 0,"R1": 0,"R2": 0, Total: 0},
      5:{OE:5,"R1.1": 0,"R1.2": 0,"R2.1": 0,"R3.1": 0,"R4.1": 0,"R4.2": 0,"R4.3": 0,"R5.1": 0,"R5.2": 0,"R1": 0,"R2": 0, Total: 0},
    };
  
   if (!objetivos[objetivo]) {
      objetivos[objetivo] = {OE: objetivo,"R1.1": null,"R1.2": null,"R2.1": null,"R3.1": null,"R4.1": null,"R4.2": null,"R4.3": null,"R5.1": null,"R5.2": null,"R1": null,"R2": null, Total: null};
    }
  
  if (ficha.CodPlanEstratégico.length > 5 ) {
    switch (ficha.CodPlanEstratégico.slice(0, 3)) {
      case "1.1":
        objetivos[objetivo]['R1.1']++;
        objetivos[objetivo].Total++;
        break;
      case "1.2":
        objetivos[objetivo]['R1.2']++;
        objetivos[objetivo].Total++;
        break;
      case "2.1":
        objetivos[objetivo]['R2.1']++;
        objetivos[objetivo].Total++;
        break;
      case "3.1":
        objetivos[objetivo]['R3.1']++;
        objetivos[objetivo].Total++;
        break;
      case "4.1":
        objetivos[objetivo]['R4.1']++;
        objetivos[objetivo].Total++;
        break;
      case "4.2":
        objetivos[objetivo]['R4.2']++;
        objetivos[objetivo].Total++;
        break;
      case "4.3":
        objetivos[objetivo]['R4.3']++;
        objetivos[objetivo].Total++;
        break;
      case "5.1": 
      objetivos[objetivo]['R5.1']++;
      objetivos[objetivo].Total++;
      break;
      case "5.2":
        objetivos[objetivo]['R5.2']++;
        objetivos[objetivo].Total++;
        break;
    }
  }

    const objCompleto = Object.assign({}, objetivosVacío, objetivos);

    return objCompleto;
    
  }, {});

  console.log("resultadosPorObjetivo");
  console.log(resultadosPorObjetivo);




///// TIPO y SUBS ///////

const tipoysubtipos = agruparPorTipo(fichas)

function agruparPorTipo(fichas) {
    const Asesoramiento = {};
    const Comunicación = {};
    const Evento = {};
    const Formación = {};
    const Producto = {};

    fichas.forEach((grupo) => {
      const tipo = grupo.tipo;
      const sub = grupo.subtipo;
  
      if (tipo === "Asesoramiento") {
        Asesoramiento[sub] = (Asesoramiento[sub] || 0) + 1;
        Asesoramiento.Total = (Asesoramiento.Total || 0) + 1;
      } else if (tipo === "Comunicación") {
        Comunicación[sub] = (Comunicación[sub] || 0) + 1;
        Comunicación.Total = (Comunicación.Total || 0) + 1;
      } else if (tipo === "Evento") {
        Evento[sub] = (Evento[sub] || 0) + 1;
        Evento.Total = (Evento.Total || 0) + 1;
      } else if (tipo === "Formación") {
        Formación[sub] = (Formación[sub] || 0) + 1;
        Formación.Total = (Formación.Total || 0) + 1;
      } else if (tipo === "Producto") {
        Producto[sub] = (Producto[sub] || 0) + 1;
        Producto.Total = (Producto.Total || 0) + 1;
      }
    });
  
    return { Asesoramiento, Comunicación, Evento, Formación, Producto};
  }

  console.log("Tipo y subtipos")
  console.log(tipoysubtipos)


///// ENFOQUE TRANSVERSAL /////

const enfoques = contarEnfoques(fichas)
  
function contarEnfoques(fichas) {
  const enfoques = {};

  fichas.forEach((ficha) => {
    const enfoquesFicha = Array.isArray(ficha.enfoque) ? ficha.enfoque : [ficha.enfoque];
    enfoquesFicha.forEach((enfoque) => {
      if (enfoque) { // Solo contamos si enfoque tiene un valor
        enfoques[enfoque] = (enfoques[enfoque] || 0) + 1;
        enfoques.Total = (enfoques.Total || 0) + 1;
      }
    });
  });

  return enfoques;
}


  console.log("ENFOQUES")
  console.log(enfoques)


  ///// FORMATO DE LAS ACTIVIDADES //////////

  const formatos = contarFormatos(fichas)

  function contarFormatos(fichas) {

        const formatos = encontrarLlaves(fichas, "formato")

        fichas.forEach((ficha) => {
          formatos[ficha.formato]++;
        });

        console.log(formatos)

    return formatos
  }

  const formatoParticipantes = generarObjetoFormPart(fichas)
  console.log("formatoParticipantes:")
  console.log(formatoParticipantes)

  function generarObjetoFormPart(fichas){

    const formatos = encontrarLlaves(fichas, "formato")


    fichas.forEach((ficha) => {

             formatos[ficha.formato]=formatos[ficha.formato]+ficha.participantes[3]
             formatos[ficha.formato]=formatos[ficha.formato]+ficha.ponentes[3]

        }
    );

    return formatos

  }

  function calcularPorcentajes(numeros) {
    var total = numeros.reduce((a, b) => a + b, 0);
    console.log(total)
    var porcentajes = numeros.map((numero) => Math.round((numero / total) * 1000) / 10);
    console.log(porcentajes)
    total = porcentajes.reduce((a, b) => a + b, 0);
    if (total > 100) {
        porcentajes[0] = porcentajes[0]-0.1
      }

      console.log(porcentajes)
    return porcentajes;
  }


////////Orientaciónes Estrarégicas - Asistentes - Genero"

const arrayOEAsistentestGenero = procesarDatos(fichas)

function procesarDatos(objetos) {
  const resultados = {
    OE1: [0, 0, 0],
    OE2: [0, 0, 0],
    OE3: [0, 0, 0],
    OE4: [0, 0, 0],
    OE5: [0, 0, 0],
  };

  objetos.forEach(objeto => {
    const oe = objeto.CodPlanEstratégico ? `OE${objeto.CodPlanEstratégico.charAt(0)}` : null;

    if (oe && resultados[oe] && objeto.participantes && objeto.participantes.length >= 3) {
      resultados[oe][0] += objeto.participantes[0] || 0; // Mujeres (posición 0)
      resultados[oe][1] += objeto.participantes[1] || 0; // Hombres (posición 1)
      resultados[oe][2] += objeto.participantes[2] || 0; // Otros (posición 2)
    }
  });

  const arrayResultados = [];
  for (let i = 1; i <= 5; i++) {
    const oe = `OE${i}`;
    if (resultados[oe] && (resultados[oe][0] > 0 || resultados[oe][1] > 0 || resultados[oe][2] > 0)) {
      arrayResultados.push([oe, resultados[oe][0], resultados[oe][1], resultados[oe][2]]); // Correcto orden: OE, Mujeres, Hombres, Otros
    }
  }

  arrayResultados.unshift(["Orientación estratégica", "Mujeres", "Hombres", "Otros"]);

  return arrayResultados;
}

/////// ACTIVIDADES PROPIAS y EXTERNAS ////
function contarActividades(objetos) {
  let totalActividades = objetos.length;
  let actividadesExternas = 0;

  for (let objeto of objetos) {
    if (objeto.externa !== null && objeto.externa !== undefined && objeto.externa !== "") {
      actividadesExternas++;
    }
  }

  let actividadesPropias = totalActividades - actividadesExternas;
  
  let object = {
    "Actividades propias": actividadesPropias,
    "Actividades externas": actividadesExternas
  }
  
    return object
}


const externasInternas = contarActividades(fichas);
console.log ("ACTIVIDADES EXTERNAS INTERNAS")
console.log(externasInternas);
////////////////////////////////////////////


///////////////////////////////////////////////////////////
//////GENERAR CONTEO DE PAISES PARA GRAFICO DE MAPA /////////

function contarPaises(objetos, paises) {
  const conteo = {};
  let otros = 0;

  // Inicializar el conteo para todos los países en la lista
  for (const pais in paises) {
    conteo[paises[pais]] = 0;
  }

  for (const objeto of objetos) {
    const pais = obtenerCodigoPais(objeto.país);
    if (pais === "Otro" || pais === "ERRor") {
      otros++;
    } else {
      if (conteo[pais] !== undefined) { // Verificar si el país está en la lista
        conteo[pais]++;
      }
    }
  }

  // Sumar el conteo de "Otro" a todos los países en la lista
  for (const pais in conteo) {
    conteo[pais] += otros;
  }

  return conteo;
}


const paises = {
  "AD": "AD",
  "AR": "AR",
  "BO": "BO",
  "BR": "BR",
  "CL": "CL",
  "CO": "CO",
  "CR": "CR",
  "CU": "CU",
  "EC": "EC",
  "SV": "SV",
  "ES": "ES",
  "GT": "GT",
  "HN": "HN",
  "MX": "MX",
  "NI": "NI",
  "PA": "PA",
  "PY": "PY",
  "PE": "PE",
  "PT": "PT",
  "DO": "DO",
  "UY": "UY",
  "VE": "VE"
};

function convertirObjetoAArray(objeto) {
  const array = [["País", "Actividades"]]; // Encabezado del array

  for (const pais in objeto) {
    array.push([pais, objeto[pais]]);
  }

  return array;
}

const resultado = contarPaises(fichas, paises);
var arrayPaises = [convertirObjetoAArray(resultado)];
arrayPaises = arrayPaises[0];//con esto se quita el array de array (corchetes que lo envuelven)
console.log("Conteo de países:");
console.log(arrayPaises);

/////VALOR MINIMO DE ACTIVIDADES//////
const valoresNumericos = [];

for (let i = 1; i < arrayPaises.length; i++) {
  valoresNumericos.push(arrayPaises[i][1]);
}

const valorMinimoActivPorPais = Math.min(...valoresNumericos);

///////////////////////////////////////////////
////////////////////////////////////////////////

///////////////////////////////////////////////
///////// CONTAR LINEAS DE ACCIÓN /////////////
function contarLAs(objetos) {
  const las = {};

  for (const objeto of objetos) {
    const codContable = objeto.CodContable;

    if (codContable && typeof codContable === "string") {
      const la = codContable.substring(0, 5); // Extraer los primeros 3 caracteres

      if (las[la]) {
        las[la]++;
      } else {
        las[la] = 1;
      }
    }
  }

  return las;
}

const LAs = contarLAs(fichas);
console.log("LASSSSSSSSSSS");
console.log(LAs);

const arrayLAs = transformarObjetoEnArray(LAs);
console.log("Array de LAs:");
console.log(arrayLAs);

const arrayLAsRes = transformarObjetoconResEnArray(LAs);
console.log("Array de LAs con resultados:");
console.log(arrayLAsRes);

function transformarObjetoconResEnArray(objeto) {
  const claves = Object.keys(objeto);
  const resultado = {};

  // Agrupar las claves por los tres primeros caracteres
  claves.forEach((clave) => {
    const resultadoClave = clave.substring(0, 3);
    if (!resultado[resultadoClave]) {
      resultado[resultadoClave] = {};
    }
    resultado[resultadoClave][clave] = objeto[clave];
  });

  // Crear el array de arrays
  const encabezado = ["Resultado"];
  claves.forEach((clave) => {
    encabezado.push(`${clave} (${objeto[clave]})`);
  });
  const arrayResultado = [encabezado];

  // Crear una fila para cada resultado
  Object.keys(resultado).forEach((resultadoClave) => {
    const fila = [resultadoClave];
    claves.forEach((clave) => {
      fila.push(resultado[resultadoClave][clave] || 0);
    });
    arrayResultado.push(fila);
  });

  return arrayResultado;
}
function transformarObjetoEnArray(objeto) {
  const arrayResultado = [["Linea de acción", "Cantidad"]];

  for (const lineaAccion in objeto) {
    arrayResultado.push([lineaAccion, objeto[lineaAccion]]);
  }

  return arrayResultado;
}

///////////////////////////////////////////////////////
///////////////////////////////////////////////////////

////ARMADO DE GRUPO DEVUELTO
    const estadisticas = {
      totalActividades, // es un numero
      totalAsistentes,  // definir [0] mujeres, [1] hombres, [2] otros, [3] total
      totalPonentes,
      resultadosPorObjetivo, // definir por objetivo [1,2,3,4] los diferentes resultados [R1,R2,R3,R4]
      tresActividadesConMasAsistentes,  //definir la act [0,1,2] y seleccionar .nombre .participantes
      tipoysubtipos, // definir el tipo y luego seleccionar .subtipo (ej: tipoysubtipos.Comunicación["Total"])
      enfoques,
      formatos,
      formatoParticipantes,
      arrayOEAsistentestGenero,
      externasInternas,
      arrayPaises,
      valorMinimoActivPorPais,
      LAs,
      arrayLAs,
      arrayLAsRes
    }

    return(estadisticas)

}
