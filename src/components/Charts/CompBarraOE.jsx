import React from "react";
import { Chart } from "react-google-charts";


function CompBarraOE ({stats, title, cuadroTipo, state}) {

console.log ("barras stacked stats")
console.log(stats)
//console.log(newGroups)

const data = generarDataParaGrafico(stats)


function generarDataParaGrafico(data) {
  if (!data || data.length < 2) {
    return [[], []]; // Manejo de datos inválidos
  }

  const encabezadosOriginales = data[0];
  const numColumnas = encabezadosOriginales.length;
  const totales = {};

  // Inicializa los totales para cada columna (excepto la primera)
  for (let j = 1; j < numColumnas; j++) {
    totales[j] = 0;
  }

  // Calcula los totales
  for (let i = 1; i < data.length; i++) {
    for (let j = 1; j < numColumnas; j++) {
      totales[j] += data[i][j];
    }
  }

  // Crea los nuevos encabezados
  const nuevosEncabezados = [encabezadosOriginales[0]]; // Agrega el primer encabezado (Delegación)

  for (let j = 1; j < numColumnas; j++) {
    nuevosEncabezados.push(`${encabezadosOriginales[j]} ${totales[j] > 0 ? `(tot.${totales[j]})` : ''}`);
  }

  const newData = [nuevosEncabezados, ...data.slice(1)];

  return newData;
}


function generarDataConTooltips(data) {
  if (!data || data.length < 2) {
      return [[], []];
  }

  const newData = [data[0]]; // Copia la cabecera

  for (let i = 1; i < data.length; i++) {
      const oe = data[i][0];
      const hombres = data[i][1];
      const mujeres = data[i][2];
      const otros = data[i][3];

      newData.push([
          oe,
          hombres,
          `OE${oe.slice(2)} - Hombres (${hombres})`, // Tooltip para Hombres
          mujeres,
          `OE${oe.slice(2)} - Mujeres (${mujeres})`, // Tooltip para Mujeres
          otros,
          `OE${oe.slice(2)} - Otros (${otros})` // Tooltip para Otros
      ]);
  }

  console.log("nwedatatooltipsnwedatatooltipsnwedatatooltipsnwedatatooltipsnwedatatooltipsnwedatatooltipsnwedatatooltipsnwedatatooltips")
  console.log(newData)
  return newData;
}

  const colors = ["adb2eb","a5e381","ffe587","c6e3e6","58adb2","7465A2"]
  
  const options = {
    title: `${title}`,
    titleTextStyle: {
        fontSize: 15,
        fontFamily: "Arial"
    },
    chartArea: { 
      width: "80%", 
      left:120,
      right: 160,
      top: 60,
      bottom: 40
   },
    isStacked: state,
    hAxis: {
      minValue: 0,
      format: "#"
    },
    colors: colors,
    selectionMode: "multiple",
    vAxis:{
     format: "#",
    },
    annotations: {
      alwaysOutside: false,
    },
    focusTarget: 'category',
    tooltip: { isHtml: false, trigger: 'both' } // Importante para tooltips de texto plano
    
  };


  return (
    <Chart
      chartType={cuadroTipo}
      width="100%"
      height="100%"
      data={data}
      options={options}
    />
  );
}


export default CompBarraOE