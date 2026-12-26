import React from "react";
import { Chart } from "react-google-charts";
import './Charts.css'

function BarraActivObj ({stats, title, totalActividades}) {

  console.log("estaditicas BARRA ACTIVIDADES ORIENTACIÓN")
  console.log(stats)

  const actTotal = totalActividades
  
  const data = crearArraysData(stats)

function crearArraysData(objeto) {
  const arrays = [["Orientación Estretégica (OE)","Nro. de actividades",{role: "annotation",type: "string",}]];

  for (let OE = 1; OE < 6; OE++) {
    if (objeto[OE]?.Total !== 0) {
      arrays.push(
        [`OE.${objeto[OE].OE} (${objeto[OE].Total})`, objeto[OE].Total, porcentajeVal(objeto[OE].Total) ]
        );
      }
    }

    return arrays;
  }

  
  function porcentajeVal(val) {
      let percent = (val/totalActividades)*100
      percent = percent.toFixed(2)+"%"
  
      return percent
    }

  const options = {
    
      title: `${title}`,
      //subtitle: "Sales, Expenses, and Profit: 2014-2017",
    
      legend: { position: "none" },   
      titleTextStyle: {
        fontSize: 15,
    },
    hAxis: {
      title: `Total de actividades ${actTotal}`,
      format:"#"
    },
    colors: ["#58ADB2"],
      is3D:true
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

export default BarraActivObj
