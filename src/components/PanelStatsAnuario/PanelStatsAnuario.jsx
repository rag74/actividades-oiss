import React from 'react'
import './PanelUser.css';
import { useNavigate , Link, useLocation} from 'react-router-dom'
import { useUserAuth } from "../../context/UserAuthContext"

function PanelStatsAnuario({userLevels, user, yearLink}) {

  const {OISSViñetas} = useUserAuth()
  const navigate = useNavigate();
  const location = useLocation();

  const gotoHandle= (center,destino)=>{
    console.log(center,destino)
    navigate(`/${destino}/${yearLink}/${center}/`)

  }

  const viñetaCentro = OISSViñetas.map(item=>(
          <div key={item.sigla}>
                <div className="viñeta" >
                  <h3>{item.centro}</h3>
                  <Link to={`../ANUARIO/stats/2024/${item.sigla}`}><div class="buttonNew ml-0">Estadísiticas generales</div></Link>
                  <Link to={`../ANUARIO/cuadro/2024/${item.sigla}`}><div class="buttonNew ml-0">Cuadro informe (actividades)</div></Link>
                </div>
            </div>
            ))

 
  return (
    <>
            <div className="viñeta fondoCel" >
                <h3>Estadísiticas OISS completas</h3>
                
                <Link to="../ANUARIO/stats/2024/OISS"><div class="buttonNew ml-0">Estadísiticas generales</div></Link>
                <Link to="../ANUARIO/statscomp/2024/OISS"><div class="buttonNew ml-0">Estadísiticas comparadas</div></Link>
                
            </div>
            {viñetaCentro}
    </>
  )
}

export default PanelStatsAnuario