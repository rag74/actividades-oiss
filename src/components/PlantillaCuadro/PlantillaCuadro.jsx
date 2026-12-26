import React from "react";
import './PlantillaCuadro.css'
import CuadroContainer from "../CuadroContainer/CuadroContainer";

function PlantillaCuadro() {
  return (
    <>
      <table id="tableCuadro">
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
              <div class="content-cuadro"><CuadroContainer/></div>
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
    </>
  );
}

export default PlantillaCuadro;
