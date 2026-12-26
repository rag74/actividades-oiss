import React from "react";
import { Chart } from "react-google-charts";
import './Charts.css'


function BarraFormatoPresVirtual({stats, title}) {



console.log ("barras formato pres/virtual stats")
console.log(stats)

var totalAsistentes = sumarValoresObjeto(stats)

if (stats["Digital"] == 3){
  console.log("no existe")
}
//console.log(newGroups)

const objetoOrdenado = ordenarObjeto(stats);

const data = crearArraysData(objetoOrdenado)


//Modificar "undefined" por null o 0

function cambiarUndefined(myArray) {
    for (let i = 0; i < myArray.length; i++) {
      if (myArray[i] === undefined) {
        myArray[i] = 0;
      }
    }
}

function sumarValoresObjeto(objeto) {
  let suma = 0;
  for (const propiedad in objeto) {
    if (objeto.hasOwnProperty(propiedad)) { // Verifica que la propiedad sea propia del objeto
      suma += objeto[propiedad];
    }
  }
  return suma;
}

console.log("DATA ORIGINAL:")
console.log(data)


// Con function puedes usarla antes de declararla
function buscarPorCoincidencia(patron) {
  const clave = Object.keys(stats).find(key => 
    key.toLowerCase().includes(patron.toLowerCase())
  );
  return clave ? stats[clave] : 0;
}


function crearArraysData(stats) {
    const arrays = [["Tipo", 
                      "Presencial"+nroAsistAct(stats["Presencial"]), 
                      "Digital"+nroAsistAct(buscarPorCoincidencia("digita")),
                      "Híbrida (retransmisión en directo)"+nroAsistAct(buscarPorCoincidencia("híbrid")),
                      "Mixto (presencial + virtual)"+nroAsistAct(buscarPorCoincidencia("mixt")),
                      "Virtual sincrónica"+nroAsistAct(buscarPorCoincidencia("virtual sinc")),
                      "Virtual asincrónica"+nroAsistAct(buscarPorCoincidencia("virtual asinc")),
                      { role: 'annotation' }]];

                      

    const arrayPres = ["Presencial", stats["Presencial"], ,,,,,stats["Presencial"]]
    const arrayVir =  ["Virtual (completa o de apoyo)",,
                      buscarPorCoincidencia("digita"),
                      buscarPorCoincidencia("híbrid"),
                      buscarPorCoincidencia("mixt"),
                      buscarPorCoincidencia("virtual sinc"),
                      buscarPorCoincidencia("virtual asinc"),
                      (totalAsistentes - buscarPorCoincidencia("presencial"))
                      ];


    /*    const arrays = [["Tipo", 
                      "Presencial"+nroAsistAct(stats["Presencial"]), 
                      "Digital"+nroAsistAct(stats["Digital"]),
                      "Híbrida (retransmisión en directo)"+nroAsistAct(stats["Híbrida (retransmisión en directo)"]),
                      "Mixto (presencial + virtual)"+nroAsistAct(stats["Mixto (presencial + virtual)"]),
                      "Virtual sincrónica"+nroAsistAct(stats["Virtual sincrónica"]),
                      "Virtual asincrónica"+nroAsistAct(stats["Virtual asincrónica"]), 
                      { role: 'annotation' }]];
    
          const arrayVir = ["Virtual (completa o de apoyo)", , stats["Digital"], stats["Híbrida (retransmisión en    directo)"],stats["Mixto (presencial + virtual)"],stats["Virtual sincrónica"],stats["Virtual asincrónica"],
                                                        (totalAsistentes-stats["Presencial"])]*/

    cambiarUndefined(arrayPres) 
    cambiarUndefined(arrayVir) 

      arrays.push(arrayPres)
      arrays.push(arrayVir)

      console.log("ARMADO ARRAY FINAL")
      console.log(arrays) 
  
      return arrays;

    }


function nroAsistAct(tipo){
  if (tipo != undefined) {
    return ` (${tipo})`
  } else {return ""}
}
    

function ordenarObjeto(objeto) {
        const keys = Object.keys(objeto);
        const sortedKeys = keys.sort();
        const sortedObject = {};
      
        for (const key of sortedKeys) {
          sortedObject[key] = objeto[key];
        }
        return sortedObject;
      }

  const colors = ["adb2eb","a5e381","ffe587","c6e3e6","58adb2","7465A2"]
  
  const options = {
    title: `${title}`,
    titleTextStyle: {
        fontSize: 15,
        fontFamily: "Arial"
    },
    legend: { position: "right" },  
    chartArea: { 
        width: "60%",
        
        
    },
    isStacked: true,
    hAxis: {
      title: "Asistentes totales",
      minValue: 0,
    },
    vAxis: {
  
    },
    colors: colors,
    selectionMode: "multiple",
    annotations: {
      alwaysOutside: true,
    }

  };


  return (
    <Chart
      chartType="BarChart"
      width="100%"
      height="100%"
      data={data}
      options={options}
    />
  );
}

export default BarraFormatoPresVirtual
