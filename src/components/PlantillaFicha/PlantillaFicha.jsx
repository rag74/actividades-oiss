import React from "react";
import './PlantillaFicha.css'
import FichaImpresiónContainer from "../Pruebas/FichaImpresiónContainer/FichaImpresiónContainer";

function PlantillaFicha() {
  return (
    <>
      <table id="tableFicha">
        <thead>
          <tr>
            <td>
              <div class="header-space-ficha">&nbsp;</div>
            </td>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <div class="content-ficha"><FichaImpresiónContainer/></div>
            </td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <td>
              <div class="footer-space-ficha">&nbsp;</div>
            </td>
          </tr>
        </tfoot>
      </table>
    </>
  );
}

export default PlantillaFicha;