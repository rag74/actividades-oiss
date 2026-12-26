import React from "react";
import { Chart } from "react-google-charts";

function BarraCompResultReg({ stats, title }) {
  const data = crearArraysData(stats);

  function crearArraysData(objeto) {
    if (!objeto) return [["Orientacion Estratégica"]];

    const filas = [];

    for (let OE = 1; OE < 6; OE++) {
      const itemOE = objeto[OE];
      if (!itemOE) continue;

      const fila = [
        `OE.${itemOE.OE ?? OE}`,
        itemOE["R1.1"],
        itemOE["R1.2"],
        itemOE["R2.1"],
        itemOE["R3.1"],
        itemOE["R4.1"],
        itemOE["R4.2"],
        itemOE["R4.3"],
        itemOE["R5.1"],
        itemOE["R5.2"],
      ];

      filas.push(fila);
    }

    // 1. Reemplazamos null/undefined por 0
    const filasSinNull = nuevoSinNull(filas);

    // 2. Filtramos las OE que no tienen resultados (suma total de R1.1..R5.2 === 0)
    const filasConDatos = filasSinNull.filter((fila) => {
      const totalOE = fila
        .slice(1)
        .reduce((acc, val) => acc + (Number(val) || 0), 0);
      return totalOE > 0;
    });

    // 3. Calculamos los totales por columna (resultado) solo sobre las OE visibles
    const resultado = filasConDatos.reduce(
      (acumulador, arrayActual) => {
        for (let i = 1; i < arrayActual.length; i++) {
          acumulador[i] = (acumulador[i] || 0) + arrayActual[i];
        }
        return acumulador;
      },
      ["Orientacion Estratégica"]
    );

    // 4. Armamos la cabecera con los totales
    const etiquetas = [
      "Orientacion Estratégica",
      "R1.1",
      "R1.2",
      "R2.1",
      "R3.1",
      "R4.1",
      "R4.2",
      "R4.3",
      "R5.1",
      "R5.2",
    ];

    const cabeceraArr = etiquetas.map((etiqueta, i) => {
      if (i === 0) return etiqueta;
      return resultado[i] && resultado[i] !== 0
        ? `${etiqueta} (${resultado[i]})`
        : etiqueta;
    });

    return [cabeceraArr, ...filasConDatos];
  }

  const colors = ["adb2eb", "a5e381", "ffe587", "c6e3e6", "58adb2", "7465A2"];

  const options = {
    title: `${title}`,
    titleTextStyle: {
      fontSize: 15,
      fontFamily: "Arial",
    },
    chartArea: { width: "60%" },
    isStacked: true,
    hAxis: {
      title: "Actividades (OE/R)",
      minValue: 0,
      format: "#",
    },
    colors: colors,
    selectionMode: "multiple",
    vAxis: {
      format: "#",
    },
  };

  return (
    <Chart
      chartType="ColumnChart"
      width="100%"
      height="100%"
      data={data}
      options={options}
    />
  );
}

export default BarraCompResultReg;

function nuevoSinNull(arrays) {
  return arrays.map((array) =>
    array.map((elemento, index) => {
      if (index === 0) return elemento; // Mantenemos la etiqueta "OE.x"
      return elemento === null || elemento === undefined ? 0 : Number(elemento) || 0;
    })
  );
}
  //["Orientación Estretégica (OE)","R1.1","R1.2","R2.1","R3.1","R4.1","R4.2","R4.3","R5.1","R5.2"]