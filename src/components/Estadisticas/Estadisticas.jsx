import { useEffect, useState } from "react"
import React from 'react'
import './Estadisticas.css'
import SkeletonFicha from "../SkeletonFicha/SkeletonFicha";
import { Link, useNavigate , useLocation} from 'react-router-dom';
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import TortaReg from "../Charts/TortaReg"
import BarraTipoActReg from "../Charts/BarraTipoActReg"
import TortaSubTipoReg from "../Charts/TortaSubTipoReg"
import BarraCompResultReg from "../Charts/BarraCompResultReg"
import BarraActivObj from "../Charts/BarraActivObj"
import BarraColumnaFormato from "../Charts/BarraColumnaFormato"
import ActividadesReg from "../Charts/ActividadesReg"
import TortaFormReg from "../Charts/TortaFormReg "
import BarraFormatoPresVirtual from "../Charts/BarraFormatoPresVirtual"
import CompBarraOE from "../Charts/CompBarraOE" 
import LocacionPaises from "../Charts/LocacionPaises"
import BarraResultLAS from "../Charts/BarraResultLAS"


function Estadisticas({nivelUsuarioS ,user ,REG, YEAR,fichas, loading, codigosPlan, generarStats, numeroALetras,OISSCentro}) {

    const [load, setLoad] = useState(true)
    const [stats, setStats] = useState()
    const navigate = useNavigate()
    const location = useLocation();

useEffect(() => {
        ////quitar actividades en que el codigo del plan estrat empieza con 6 = OT)////
          const fichasFiltradas = fichas.filter(ficha => !ficha.CodPlanEstratégico.startsWith('6'));
          
          const estadisticas = generarStats(fichasFiltradas)
          setStats(estadisticas)
          setLoad(false)
        }, [])


const [titleText, setTitleText] = useState()

useEffect(() => {
            if (REG != "OISS") {
                setTitleText("Estadísticas - "+OISSCentro[REG]+" "+YEAR)
              } else { 
                  setTitleText("O.I.S.S. - Estadísticas generales "+YEAR)
                }
                
                document.title = titleText
            }, [titleText])



  return (
    <>
    {load ?
    
    <SkeletonFicha/>
    :
    <div className="contentStats">
          <h1 className="fw300">{REG != "OISS" ? <>Estadísiticas - {OISSCentro[REG]} {YEAR}</> : <>O.I.S.S. - Estadísticas generales {YEAR}</>}</h1>
          <div className="panel-header fijo-menu mt-5">
              {!location.pathname.includes('ANUARIO') &&
                 <Link onClick={() => navigate(-1)} to={`/actvidades/${YEAR}/${REG}`}><div class="buttonNew ml-0"><i class="fa-solid fa-arrow-left"></i></div></Link>
               }
          </div>  
        
    {stats.totalActividades > 0 && 
    <> 
      <div className="marcoStats">  
        <h1 className="fw300">{REG != "OISS" ? <>Estadísiticas del {OISSCentro[REG]} {YEAR}</> : <>O.I.S.S - Estadísticas generales</>}</h1>

        <div className="separadorChart"/>

        <div className="contResp">
          <div>
            <ResponsiveContainer width={400} height={300}>
              <TortaReg stats = {stats.totalAsistentes} title = {"Asistentes - participación por género"} />
            </ResponsiveContainer>
          </div>
          <div>
            <ResponsiveContainer width={400} height={300}>
              <TortaReg stats = {stats.totalPonentes} title = {"Ponentes - participación por género"} /> 
            </ResponsiveContainer>    
          </div>
        </div>
        
        <div className="separadorChart"/>

        <div className="contResp">
            <ResponsiveContainer width={800} height={320}>
              <BarraTipoActReg stats = {stats.tipoysubtipos} totalActividades = {stats.totalActividades} />
            </ResponsiveContainer>
        </div>

       <div className="nuevo-corte "></div>
       <div className="separadorChart mt-50stats "/> 

     
        <div className="contResp minHeightStats">
          {stats.tipoysubtipos.Asesoramiento.Total > 0 &&
            <ResponsiveContainer width={370} height={210}>
              <TortaSubTipoReg stats = {stats.tipoysubtipos.Asesoramiento} title = {"Asesoramiento - Subtipos"} />
            </ResponsiveContainer>
            }
          {stats.tipoysubtipos.Comunicación.Total > 0 &&
            <ResponsiveContainer width={370} height={210}>
              <TortaSubTipoReg stats = {stats.tipoysubtipos.Comunicación} title = {"Comunicación - Subtipos"} />
            </ResponsiveContainer>
          }
          {stats.tipoysubtipos.Evento.Total > 0 &&
            <ResponsiveContainer width={370} height={210}>
              <TortaSubTipoReg stats = {stats.tipoysubtipos.Evento} title = {"Evento - Subtipos"} />
            </ResponsiveContainer>
          }
          {stats.tipoysubtipos.Formación.Total > 0 &&
            <ResponsiveContainer width={370} height={210}>
              <TortaSubTipoReg stats = {stats.tipoysubtipos.Formación} title = {"Formación - Subtipos"} />
            </ResponsiveContainer>
          }
          {stats.tipoysubtipos.Producto.Total > 0 &&
            <ResponsiveContainer width={370} height={210}>
              <TortaSubTipoReg stats = {stats.tipoysubtipos.Producto} title = {"Producto - Subtipos"} />
            </ResponsiveContainer>
          }
        </div> 
 

        <div className="nuevo-corte "></div> 
        <div className="separadorChart"/> 

        <div className="contResp">
            <ResponsiveContainer width={800} height={350}>
              <BarraActivObj stats = {stats.resultadosPorObjetivo} title = {"Actividades por Orientación Estrategica"} totalActividades = {stats.totalActividades} />
            </ResponsiveContainer> 

            <ResponsiveContainer width={800} height={350}>
              <CompBarraOE stats = {stats.arrayOEAsistentestGenero} cuadroTipo = {"BarChart"} state = {"false"} title = {"Orientaciónes Estrarégicas - Asistentes - Genero"} />
            </ResponsiveContainer>
        </div>

        <div className="nuevo-corte "></div> 
        <div className="separadorChart"/>
        <div className="contResp">
          <ResponsiveContainer width={"100%"} height={700}>
                <BarraCompResultReg stats = {stats.resultadosPorObjetivo} title = {"Orientación Estrategica / Resultados"} />
          </ResponsiveContainer> 
        </div>

        <div className="contResp">
          <ResponsiveContainer width={"100%"} height={730}>
                <BarraResultLAS stats = {stats.arrayLAsRes} title = {"Resultados / Lineas de acción"} />
          </ResponsiveContainer>
        </div>

        <div className="separadorChart"/>
        <div className="nuevo-corte "></div> 

        <div className="contResp">
            
            <ResponsiveContainer width={400} height={350}>
              <TortaSubTipoReg stats = {stats.formatos} title = {"Formatos de actividades (porcentajes)"} />
            </ResponsiveContainer>

            <ResponsiveContainer width={400} height={350}>
              <BarraColumnaFormato stats = {stats.formatos} title = {"Formatos de actividades (cantidad)"} />
            </ResponsiveContainer>

        </div>

        <div className="separadorChart"/>
        <div className="contResp">
            <ResponsiveContainer width={400} height={350}>
              <TortaFormReg stats = {stats.formatoParticipantes} title = {"Formato por asistentes (porcentajes)"} />
            </ResponsiveContainer>

            <ResponsiveContainer width={400} height={350}>
              <BarraColumnaFormato stats = {stats.formatoParticipantes} title = {"Formato por asistentes (cantidad)"} />
            </ResponsiveContainer>
        </div>

        <div className="nuevo-corte "></div> 
        <div className="separadorChart"/>
        <div className="contResp">
          <ResponsiveContainer width={"100%"} height={700}>
              <BarraFormatoPresVirtual stats = {stats.formatoParticipantes} title = {"Formato Presencial / Virtual (completa o de apoyo) por asistentes"} totalAsistentes = {stats.totalAsistentes}/>
            </ResponsiveContainer>
        </div>

        <div className="nuevo-corte "></div>  
        <div className="separadorChart mt-50stats "/>

        <div className={`contResp ${Object.keys(stats.enfoques).length === 0 ? 'none' : ''}`}>
            <ResponsiveContainer width={"80%"} height={600}>
              <TortaSubTipoReg stats = {stats.enfoques} title = {"Enfoques transversales"} />
            </ResponsiveContainer>
        </div> 

        <div className="contResp">
            <ResponsiveContainer width={"80%"} height={600}>
              <TortaSubTipoReg stats = {stats.externasInternas} title = {"Participación en actividades externas"} />
            </ResponsiveContainer>
        </div> 

        <div className="separadorChart"/>
          
        {location.pathname.includes('OISS') &&
              <>
              <p className="titleContResp">Distribución geográfica de actividades por país de realización*</p>
              <div className="separadorChart"/>
                
              <div className="contResp">
                  <ResponsiveContainer width={"100%"} height={600}>
                    <div className="rectan">
                    </div>
                    <div className="moverDentro">
                      <LocacionPaises stats = {stats.arrayPaises} title = {"Países"} />
                    </div>
                    
                  </ResponsiveContainer>
                  <p className="bajadaMapa">*Las actividades programadas para toda iberoamerica ({stats.valorMinimoActivPorPais} en total) fueron distribuidas y contabilizadas equitativamente para todos los paises de la región</p>
              </div> 
              </>
            }

        {/*
        <div className="contResp">
            <ResponsiveContainer width={"100%"} height={600}>
              <ActividadesReg fichas = {fichas} />
            </ResponsiveContainer>
        </div>
          */}
    {/*
        //ACTIVIDADES//
        <div className="contResp">
            <ResponsiveContainer width={"100%"} height={400}>
              <ActividadesReg fichas = {fichas} />
            </ResponsiveContainer>
        </div>
    
        Estadisticas
        {stats.totalActividades}
        {stats.totalAsistentes.total}
        {stats.resultadosPorObjetivo[2].R3}
        {stats.tresActividadesConMasAsistentes[0].nombre}
        {stats.tipoysubtipos.Comunicación["Newsletter"] && <h1>{stats.tipoysubtipos.Comunicación["Newsletter"]}</h1>}
        {stats.enfoques["Total"] && <h1>Hay {stats.enfoques["Total"] } actividades que tienen algun tipo de enfoque</h1>}
        {stats.enfoques["Huella de carbono reducida"] && <h1>Hay {stats.enfoques["Huella de carbono reducida"]} actividades con efoque de "Espacio Accesible"</h1>}
        {stats.enfoques["Huella de carbono reducida"] && <h1>Hay {numeroALetras(stats.enfoques["Total"]).toLowerCase()} actividades con efoqutorta1e de "Espacio Accesible"</h1>}
        {numeroALetras(25).toLowerCase()}
        {stats.tipoysubtipos.Asesoramiento.Total}
    */} 
    </div> 
      </>}  
    </div>
    }

    </>
    )
}

export default Estadisticas
