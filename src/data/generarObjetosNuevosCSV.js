
import { obtenerCodigoPais } from './obtenerCodigoPais';
// Function to convert the JSON(Array of objects) to CSV.
export function generarObjetosNuevosCSV(fichas) {

    const nuevosObjetos = [];
    


        for (const dato of fichas) {

           if (dato.tipoFicha === "publicada"){
                    let nombreCorto
                    let otraEntidad
                    let organizador
                    dato.fechainicio=timestampToDate(dato.fechainicio)
                    dato.fechafinal=timestampToDate(dato.fechafinal)
                    dato.modificación=timestampToDate(dato.modificación)

                    if (dato.CodContable === "S/C") {
                        dato.CodContable = dato.CodPlanEstratégico+"- "+dato.CodContable;
                    }

                    if (dato.país == "Otro") {
                        dato.país  = "Iberoamérica"
                    }

                    if (dato.nombreCorto != null) {
                        nombreCorto = dato.CodContable.slice(0, -1)+'_'+dato.tipo[0]+'_'+dato.nombreCorto+'_'+obtenerCodigoPais(dato.país)} else {
                            nombreCorto = ""
                        }
                    
                    if (dato.organizador === "OISS" && dato.organizadorDetalle == "CIAPAT-AR"){
                        dato.organizador = "CR Cono Sur"
                        dato.organizadorApoya = "CIAPAT-AR"
                    } else if (dato.organizador === "OISS" && dato.organizadorDetalle != "CIAPAT-AR"){
                        dato.organizador = dato.organizadorDetalle
                    }else if (dato.organizador != "OISS"){
                        dato.organizador = ""
                        otraEntidad = dato.organizadorDetalle
                    }

                    const nuevoObjeto = {
                        "Nombre Corto": nombreCorto,
                        "Título": dato.titulo,
                        "OE": "OE"+dato.CodPlanEstratégico[0],
                        "Código contable": dato.CodContable.slice(0, -1),
                        "Cod Archivo": dato.tipo[0],  
                        "Nombre Completo": dato.titulo,
                        "Financiación": dato.financiación,
                        "Tipología": dato.tipo,
                        "Subtipo": dato.subtipo,
                        "Formato": dato.formato,
                        "Fecha Inicio": dato.fechainicio,
                        "Fecha Fin": dato.fechafinal,
                        "Localidad Realización": dato.localidad,
                        "País Realización": dato.país,
                        "Organiza OISS": dato.organizador,
                        "Organiza otro": otraEntidad,
                        "Apoyo organizador":dato.organizadorApoya,
                        "Cofinancia": dato.cofinancia,
                        "Total Ponentes": dato.ponentes[3],
                        "Ponentes Mujeres": dato.ponentes[0],
                        "Ponentes Hombres": dato.ponentes[1],
                        "Ponentes Otros": dato.ponentes[2],
                        "Total Participantes": dato.participantes[3],
                        "Participantes Mujeres": dato.participantes[0],
                        "Participantes Hombres": dato.participantes[1],
                        "Participantes Otros": dato.participantes[2],
                        "Nº visualizaciones en streaming": dato.visualStreaming,
                        "Visualizaciones vídeos (a final de año)": dato.visualFinal,
                        "Descargas": dato.descargas,
                        "Enlace ficha": "https://actividades-oiss.netlify.app/ficha/"+dato.delegación+"/"+dato.id+"-"+dato.creado,
                        "Enlace actividad": dato.enlaceActividad,
                        "Externa": dato.externa,
                        "Enfoque": dato.enfoque,
                        "Descripción": dato.descripción,
                        "Anexo": dato.anexo,
                        "Editor": dato.editor[0],
                        "Fecha edición": dato.modificación,
                        "Destinatarios": dato.destinatarios,
                        "Fuentes": dato.fuentes,
                        "ID": dato.id,
                    };

                    reemplazarUndefinedPorVacio(nuevoObjeto)
                    nuevosObjetos.push(nuevoObjeto);
                }
            }

    quitarNombreCortoUndefined(nuevosObjetos)

    nuevosObjetos.sort((a, b) => {
        // Comparación alfabética:
        return a["Código contable"].localeCompare(b["Código contable"]);
      });
    
    console.log("Objetos nuevos")
    console.log(nuevosObjetos)

    return nuevosObjetos

}

const arrActivCVS = [
    { label: "Título", key: "Título" }, 
    { label: "Nombre Corto", key: "Nombre Corto" },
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

function reemplazarUndefinedPorVacio(obj) {
    for (const key in obj) {
      if (typeof obj[key] === 'object' && obj[key] !== null) {
        reemplazarUndefinedPorVacio(obj[key]);
      } else if (typeof obj[key] === 'undefined') {
        obj[key] = '';
      }
    }
    return obj;
  }

function quitarNombreCortoUndefined(datos){
    for (let i = 0; i < datos.length; i++) {
        if (datos[i]["Nombre Corto"].includes("undefined")) {
            datos[i]["Nombre Corto"] = "";
        }

    }
} 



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