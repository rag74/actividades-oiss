import React from "react";
import { Chart } from "react-google-charts";



function LocacionPaises({stats,title}) {


    const data2 = stats
    const options = {
        //region: '019', // Código de región para América Latina y el Caribe
        resolution: 'countries',
        displayMode: 'regions',
        //colorAxis: { colors: ['#6D9F71'] }, // Color de los países
        //backgroundColor: '#81d4fa', // Color del fondo (azul claro)
        //datalessRegionColor: '#f8bbd0', // Color de países no incluidos
        zoom: 3.5, // Nivel de zoom (ajustable)
        keepAspectRatio: true,
        //region: '019',
        center: { lat: -15, lng: -60 }, // Centro aproximado de Sudamérica
        legend: {
            position: "top" // Cambia la posición a 'top', 'left' o 'right' según necesites
          }
        
      };
    

    console.log("data en locacion en chart")
    console.log(data2)


  return (
  
    <Chart
      chartType="GeoChart"
      options={options}
      width="100%"
      height="100%"
      data={data2}
    />
    
  );
}


export default LocacionPaises;