import React from "react";
import { Chart } from "react-google-charts";


function BarraResultLAS ({stats, title}) {

console.log ("BarraResultLAS - barras stacked stats")
console.log(stats)
//console.log(newGroups)

const data = stats


  const colors = ["adb2eb","a5e381","ffe587","c6e3e6","58adb2","7465A2"]
  
  const options = {
    title: `${title}`,
    titleTextStyle: {
        fontSize: 15,
        fontFamily: "Arial"
    },
    chartArea: { width: "60%" },
    isStacked: true,
    hAxis: {
      title: "Actividades (Resultados/Linea de Acción)",
      minValue: 0,
      format: "#"
    },
    colors: colors,
    selectionMode: "multiple",
    vAxis:{
     format: "#",
    },
    
    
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


export default BarraResultLAS

/*
function generarNuevoArray(datos) {
  const nuevoArray = ['Orientación Estretégica (OE)'];

  for (let i = 0; i < datos.length; i++) {
    const oe = datos[i];
    for (let j = 1; j < oe.length; j++) {
      const valor = oe[j];
      if (valor !== null && valor !== 0) {
        nuevoArray.push(`R${i + 1}.${j} (${valor})`);
      }
    }
  }

  return nuevoArray;
}


function nuevoSinNull(arrays) {
   const sinNull = arrays.map(array => {
      return array.map(elemento => (elemento === null ? 0 : elemento));
    })
    return sinNull
  };

  //["Orientación Estretégica (OE)","R1.1","R1.2","R2.1","R3.1","R4.1","R4.2","R4.3","R5.1","R5.2"]
  */