import React from "react";
import { Chart } from "react-google-charts";

function BarraTipoActReg({stats,totalActividades}) {
 
  console.log("estaditicas BARRA TIPO REG")
  console.log(stats.Asesoramiento.Total)
  console.log(stats)
 

  const actTotal = totalActividades


  const data = crearArraysData(stats)

  function crearArraysData(stats) {
    const arrays = [["Tipo","Nro. de actividades",{role: "annotation",type: "string",}]];

    if (Object.keys(stats.Asesoramiento).length > 0){
      arrays.push(
        [`Asesoramiento (${stats.Asesoramiento.Total})`, stats.Asesoramiento.Total, porcentajeVal(stats.Asesoramiento.Total)]
        );
    }

    if (Object.keys(stats.Evento).length > 0){
      arrays.push(
        [`Evento (${stats.Evento.Total})`, stats.Evento.Total, porcentajeVal(stats.Evento.Total)]
        );
    }

    if (Object.keys(stats.Comunicación).length > 0){
      arrays.push(
        [`Comunicación (${stats.Comunicación.Total})`, stats.Comunicación.Total, porcentajeVal(stats.Comunicación.Total)]
        );
    }

    if (Object.keys(stats.Formación).length > 0){
      arrays.push(
        [`Formación (${stats.Formación.Total})`, stats.Formación.Total, porcentajeVal(stats.Formación.Total)]
        );
    }

    if (Object.keys(stats.Producto).length > 0){
      arrays.push(
        [`Producto (${stats.Producto.Total})`, stats.Producto.Total, porcentajeVal(stats.Producto.Total)]
        );
    }

    console.log("ARRAY TIPOS")
    console.log(arrays)

    return arrays

  }

  function porcentajeVal(val) {
    let percent = (val/totalActividades)*100
    percent = percent.toFixed(2)+"%"

    return percent
  }
  

  const options = {
      title: `Actividades separadas por tipo`,
      legend: { position: "none" },   
      titleTextStyle: {
        fontSize: 15,
    },
    hAxis: {
      title: `Total de actividades ${actTotal}`,
      format: "#"
    },
    colors: ["#58ADB2"],
      is3D:true,

    chartArea: {
        right: 70,  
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

export default BarraTipoActReg
