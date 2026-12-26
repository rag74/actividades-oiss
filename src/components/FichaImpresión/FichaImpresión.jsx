import React, { useRef, useState, useEffect } from 'react'
import './FichaImpresión.css'
import {useUserAuth} from '../../context/UserAuthContext';
import { Link, useNavigate , useLocation} from 'react-router-dom';
import DOMPurify from 'dompurify';
import FichaLeerAbstract from '../FichaLeerAbstract/FichaLeerAbstract';
import SelloVerificacionQR from '../SelloVerificacionQR/SelloVerificacionQR';
import BannerOrientacion from '../BannerOrientacion/BannerOrientacion';



function FichaImpresión({nivelUsuarioS,user,REG,recupero,loading}) {

   
 const {timestampToDate, obtenerCodigoPais, convertirURLsEnEnlaces} = useUserAuth()
 const [checkbox, setCheckbox] = useState(false)
 const [titleText, setTitleText] = useState()
 var pageTitle 

 const navigate = useNavigate()
 const location = useLocation();
 const rutaFicha = `/ficha/${REG}/${recupero.id}-${recupero.creado}`;

 const goBack = () => {
   navigate(-1);}

 const arrays = [recupero.tipo,recupero.destinatarios,recupero.enfoque,recupero.fuentes,recupero.organizador];

 const uniqueArray = arrays.reduce((acc, element) => acc.concat(element), []);

 console.log("FICHAIMPRESION")
 console.log(uniqueArray)
 console.log(nivelUsuarioS)
 console.log(user)
 setTimeout(() => { checkCheckboxes(uniqueArray); }, 1);

useEffect(() => {
    if (recupero.CodContable !== "S/C" && recupero.nombreCorto !== null  && obtenerCodigoPais(recupero.país) != "ERRor" ){
        setTitleText(recupero.CodContable.slice(0, -1)+'_'+recupero.tipo[0]+'_'+recupero.nombreCorto+'_'+obtenerCodigoPais(recupero.país))
    } else if (recupero.CodContable !== "S/C" && recupero.nombreCorto !== null  && obtenerCodigoPais(recupero.país) == "ERRor" ) {
        setTitleText(recupero.CodContable.slice(0, -1)+'_'+recupero.tipo[0]+'_'+recupero.nombreCorto)
    } else {
        setTitleText(recupero.titulo)
    }
     
    document.title = titleText
}, [titleText])


 
 console.log("FICHAIMPRESION")
 console.log(recupero)


const checkCheckboxes = (ids)=>{
    // Get all the checkbox elements
    const checkboxes = document.querySelectorAll("input[type=checkbox]");
  
    // Iterate over the checkboxes
    for (const checkbox of checkboxes) {
      // Check if the checkbox id is in the array
      if (ids.includes(checkbox.id)) {
        console.log(ids + " is in the array look: " + checkbox.id);
        checkbox.checked = true;

      }
      if (recupero.organizador==="OISS" && recupero.organizadorDetalle != ""){
        document.getElementById("OISS").checked = true
      }
      if (recupero.organizador==="Otra entidad (especifique)" || (recupero?.organizadorOtro !== "" && recupero?.organizadorOtro !== undefined && recupero?.organizadorOtro !== null)){
        document.getElementById("Otra entidad (especifique)").checked = true
      }
      checkbox.classList.add("noclick")
    }
  }

///SATINIZAR HTML o TEXTO
const cleanHtml = DOMPurify.sanitize(recupero.descripción)
const cleanHtmlExterna = DOMPurify.sanitize(recupero.externa)

  


  return (
    <>
{/*INICIA TABLA FICHA PARA IMPRESION ENCABEZADOS//////////////////////////////////////////+*/}  
    <table id="tablaFicha">
    <thead>
        <tr>
        <td>
            <div class="header-space-impre">&nbsp;</div>
        </td>
        </tr>
    </thead>
    <tbody>
        <tr>
        <td>
{/*-------------------------------------------------------------------*/}

{/*INICIA CONTENIDO FICHA//////////////////////////////////////////+*/}  
<div className='ficha' id="ficha">
    {!location.pathname.includes('ANUARIO') &&
        <div className="headerFichaView">
            <Link onClick={() => navigate(-1)}><div class="buttonNew ml-0"><i class="fa-solid fa-arrow-left"></i></div></Link>
            
            {(nivelUsuarioS?.nivel == 1 && REG === nivelUsuarioS?.region) || (nivelUsuarioS?.administrador === true && nivelUsuarioS?.administrador !== undefined) ?
            <Link to={`/control/${REG}/${recupero.id}-${recupero.creado}`}><div class="buttonNew ml-0">editar</div></Link> : null}


            <FichaLeerAbstract recupero={recupero} />
            
            <div class="buttonNew ml-0" onClick={() => window.print()}><i class="fa-solid fa-print"></i></div>

            <div className='qr'>
            <SelloVerificacionQR urlFicha={rutaFicha} REG={REG} />
            </div>
            
           <div>
            {recupero.tipoFicha === "encurso" && <p className='avisoEncurso'>(Aviso: esta actividad está en curso, su ficha puede no estar  completa totalmnente)</p>}
            </div>
        </div>
    }

<BannerOrientacion />

{/*///////////////////prueba impresion///////////////*/}
<div className="print-container">

    {/*QR fantasma para que no se vea en pantalla, pero si durante impresion*/}
    <div className='QR none'>
       <Link to={rutaFicha} target='_blank'>
        <SelloVerificacionQR urlFicha={rutaFicha} REG={REG} />
       </Link>
    </div>
    {/*////////////////////////////////////////////////////////////////*/}

    <div className='tablaHeader mt-5'>
        <img src="/img/logochico.png" alt="Logo OISS" class="logooissSmall"/>
        
        <table className="tablaTitulo" CELLSPACING="0">
            <thead> 
            <tr>
                <td className="ficha-colHead br bl bt" valign="top">Nombre de archivo:</td>
                <td className="ficha-colHead remainsTabHead overflow-ellipsis nombre-archivo-celda pr5 pb0 br bl bt">
                    {recupero.nombreCorto
                        ? obtenerCodigoPais(recupero.país) !== "ERRor"
                            ? `${recupero.CodContable}_${recupero.tipo[0]}_${recupero.nombreCorto}_${obtenerCodigoPais(recupero.país)}`
                            : `${recupero.CodContable}_${recupero.tipo[0]}_${recupero.nombreCorto}`
                        : recupero.titulo
                    }
                </td>
            </tr>
            <tr>
                <td class='ficha-colHead br bl bt bb'>Código de actividad:</td>
                <td class='ficha-colHead remainsTabHead pr5 br bl bt bb'>{recupero.CodContable != "S/C" ? recupero.CodContable : "sin asignar"}</td>
            </tr>
             
            </thead>
        </table>
       
    </div>

        
        <h2 className='cabecera'>Ficha de Actividad OISS</h2>
        {/* INICIO DE FICHA */}
        <div className='border-content'>
                <div className='ficha-info'>
                    <p>1. Información General</p>
                </div>
                <div className='ficha-fila-standard'>
                    <div className='ficha-colPrincipal'>
                    <p>Título de la actividad:</p>
                    </div>
                    <div className='ficha-col remains'>  {/*overflow-ellipsisTitle*/}
                    <p className='tituloFicha'>{recupero.titulo}</p>
                    </div>
                </div>

                <div className='ficha-fila-standard'>
                    <div className='ficha-colPrincipal light-blue pr-20' style={{"height" : "166px"}}>
                        <p>Tipología</p>
                        <p>de la</p>
                        <p>actividad</p>
                        <p>organizada</p>
                         <p>por la OISS:</p> 
                    </div>
                    <div className='ficha-col br p0 pc10'>
                        <div>
                            <div className='light-blue bb pl5 pt3' style={{"height" : "50px"}}>
                                <p>Codigo</p> 
                                <p>archivo</p>
                            </div>  
                            <div className='bb c pc100 ch' style={{"height" : "23.2px"}}>A</div>
                            <div className='bb c pc100 ch'style={{"height" : "23.2px"}}>C</div>
                            <div className='bb c pc100 ch' style={{"height" : "23.2px"}}>E</div>
                            <div className='bb c pc100 ch' style={{"height" : "23.2px"}}>F</div>
                            <div className='c pc100 ch' style={{"height" : "23.2px"}}>P</div>
                        </div>
                        
                    </div>
                    <div className='ficha-col br p0 pc30'>
                        <div>
                            <div className='light-blue bb pl5 pt3' style={{"height" : "50px"}}>
                                <p>Tipo</p> 
                            </div>  
                            <div className='bb c pc100 ai spaceBtw' style={{"height" : "23.2px"}}>
                                <div className='gridCod pl5'>
                                    <input type="checkbox" name="" id="Asesoramiento" className=''/>
                                    <p className='pl5'>Asesoramiento</p> 
                                </div>
                                <div>
                                    <i class="far fa-arrow-alt-circle-right pl-5 pr-5 textoVerde"></i>
                                </div>
                            </div>
                            <div className='bb c pc100 ai spaceBtw' style={{"height" : "23.2px"}}>
                                <div className='gridCod pl5'>
                                    <input type="checkbox" name="" id="Comunicación" className='' />
                                    <p className='pl5'>Comunicación</p>
                                </div>
                                <div>
                                <i class="far fa-arrow-alt-circle-right pl-5 pr-5 textoVerde"></i>
                                </div>
                            </div>
                            <div className='bb c pc100 ai spaceBtw' style={{"height" : "23.2px"}}>
                                <div className='gridCod pl5'>
                                    <input type="checkbox" name="" id="Evento" className='' />
                                    <p className='pl5'>Evento</p>
                                </div>
                                <div>
                                    <i class="far fa-arrow-alt-circle-right pl-5 pr-5 textoVerde"></i>
                                </div>
                            </div>
                            <div className='bb c pc100 ai spaceBtw' style={{"height" : "23.2px"}}>
                                <div className='gridCod pl5'>
                                    <input type="checkbox" name="" id="Formación" className='' />
                                    <p className='pl5'>Formación</p>
                                </div>
                                <div>
                                    <i class="far fa-arrow-alt-circle-right pl-5 pr-5 textoVerde"></i>
                                </div>
                            </div>
                            <div className='c pc100 ai spaceBtw' style={{"height" : "23.2px"}}>
                                <div className='gridCod pl5'>
                                    <input type="checkbox" name="" id="Producto" className='' />
                                    <p className='pl5'>Producto</p>
                                </div>
                                <div>
                                    <i class="far fa-arrow-alt-circle-right pl-5 pr-5 textoVerde"></i>
                                </div>
                            </div>
                        </div> 
                    </div>
                    <div className='ficha-col p0 remains'>
                        <div>
                            <div className='light-blue bb pl5 pt3' style={{"height" : "50px"}}>
                                <p>Subtipo</p> 
                            </div>  
                            <div className='bb c pc100 ai' style={{"height" : "23.2px"}}>
                                {recupero.tipo == "Asesoramiento" && recupero.subtipo}
                            </div>
                            <div className='bb c pc100 ai' style={{"height" : "23.2px"}}>
                                {recupero.tipo == "Comunicación" && recupero.subtipo}
                            </div>
                            <div className='bb c pc100 ai' style={{"height" : "23.2px"}}>
                                {recupero.tipo == "Evento" && recupero.subtipo}
                            </div>
                            <div className='bb c pc100 ai' style={{"height" : "23.2px"}}>
                                {recupero.tipo == "Formación" && recupero.subtipo}
                            </div>
                            <div className='c pc100 ai' style={{"height" : "23.2px"}}>
                                {recupero.tipo == "Producto" && recupero.subtipo}
                            </div>
                        </div> 
                    </div>
                </div>

                <div className='ficha-fila-standard'>
                    <div className='ficha-colPrincipal textoNaranja' style={{"minHeight" : "40px"}}>
                    <p>Si nos invitan a una actividad externa (no organizada por la OISS):</p>
                    </div>
                    <div className='ficha-col remains reduceText' style={{"white-space" : "pre-wrap"}} dangerouslySetInnerHTML={{__html: cleanHtmlExterna}
                    }>
                    
                    </div>
                </div>

                <div className='ficha-fila-standard'>
                    <div className='ficha-colPrincipal' style={{"minHeight" : "40px"}}>
                    <p>Formato de la actividad:</p>
                    </div>
                    <div className='ficha-col remains'>
                    <p>{recupero.formato}</p>
                    </div>
                </div>

                <div className='ficha-fila-standard reduceRow'>
                    <div className='ficha-colPrincipal '>
                    <p>Fecha de inicio:</p>
                    </div>
                    <div className='ficha-col remains'>
                    <p>{timestampToDate(recupero.fechainicio)}</p>
                    </div>
                </div>

                <div className='ficha-fila-standard reduceRow'>
                    <div className='ficha-colPrincipal'>
                    <p>Fecha fin:</p>
                    </div>
                    <div className='ficha-col remains'>
                    <p>{timestampToDate(recupero.fechafinal)}</p>
                    </div>
                </div>

                <div className='ficha-fila-standard'>
                    <div className='ficha-colPrincipal'  style={{"minHeight" : "46px"}}>
                    <p>Lugar de realización en actividad presencial:</p>
                    </div>
                    <div className='ficha-col p0 pc15 br'>
                        <div className='bb pl5 c' style={{"height" : "23.2px"}}>
                        Localidad</div>
                        <div className='pl5 c' style={{"height" : "23.2px"}}>
                        País</div>
                    </div>
                    <div className='ficha-col p0 remains'>
                        <div className='bb pl5 c' style={{"height" : "23.2px"}}>{recupero.localidad}</div>
                        <div className='pl5 c' style={{"height" : "23.2px"}}>{recupero.país}</div>
                    </div>
                </div>

                
                <div className='ficha-fila-standard'>
                    <div className='ficha-colPrincipal light-blue' style={{"minHeight" : "62px"}}>
                    <p>Organizada</p>
                    <p>por:</p>
                    </div>

                    <div className='ficha-col br p0 pc30'>
                        <div>
                            <div className='light-blue bb' style={{"minHeight" : "15px", "minWidth" : "100%" }}></div>  
                            <div className='bb pl5 c alignT' style={{"minHeight" : "36px"}}>
                                <input type="checkbox" name="" id="OISS" className='mt-3' />
                                <p className='pl5'>OISS</p> 
                            </div>
                            <div className='pl5 c' style={{"minHeight" : "23.6px"}}>
                                <input type="checkbox" name="" id="Otra entidad (especifique)" className='' />
                                <p className='pl5'>Otra entidad (especifique)</p> 
                            </div>
                        </div>
                    </div>

                    <div className='ficha-col p0 remains'>
                        <div>
                            <div className='light-blue bb ' style={{"minHeight" : "15px"}}></div>  
                            <div className='bb pl5' style={{"minHeight" : "23.6px"}}>
                                <p className='pl5'>Lidera: {recupero.organizador==="OISS" && recupero.organizadorDetalle}</p> 
                                <p className='pl5'>Apoya: {recupero.organizadorApoya}</p>
                            </div>
                            <div className='pl5 c' style={{"minHeight" : "23.6px"}}>
                                <p className='pl5'>{recupero.organizadorOtro=true&&recupero.organizadorOtro}
                                {recupero.organizador==="Otra entidad (especifique)"&&recupero.organizadorOtro==null&&recupero.organizadorDetalle}
                                
                                </p> 
                            </div>
                        </div>
                    </div>
                </div>

                <div className='ficha-fila-standard'>
                    <div className='ficha-colPrincipal' style={{"minHeight" : "40px"}}>
                    <p>Entidad co-financiadora:</p>
                    </div>
                    <div className='ficha-col remains'>
                    <p>{recupero.cofinanciadora}</p>
                    </div>
                </div>

                <div className='ficha-fila-standard'>
                    <div className='ficha-colPrincipal' style={{"minHeight" : "40px"}}>
                    <p>Enlace web de</p> 
                    <p>la actividad:</p>
                    </div>
                    <div className='ficha-col remains'>
                        <div dangerouslySetInnerHTML={{ __html: convertirURLsEnEnlaces(recupero.enlaceActividad) }} />  
                    </div>
                </div>

                <div className='separador mt-20 mb-20'/>
                
                <div className='ficha-info mt-20'>
                    <p>2. Información complementaria</p>
                </div>

        <div className='ficha-fila-standard pc100'>
                    <div className='ficha-colPrincipal' style={{"minHeight" : "200px"}}>
                    <p>Público destinatario:</p>
                    </div>
                    <div className='ficha-col pc40 pr50'>
                        <div className='c pc100 p0'>
                            <div>
                                <input type="checkbox" name="" id="Asesores/as" className='mr-5 mt-3' />
                            </div>
                            <div>
                                <span className=''>Asesores/as</span>
                            </div>
                        </div>
                
                        <div className='c pc100 p0'>
                            <div>
                                <input type="checkbox" name="" id="Asesores/as" className='mr-5 mt-3' />
                            </div>
                            <div>
                                <span className=''>Docentes academia</span>
                            </div>
                        </div>

                        <div className='c pc100 p0'>
                            <div>
                                <input type="checkbox" name="" id="Estudiantes" className='mr-5 mt-3' />
                            </div>
                            <div>
                                <span className=''>Estudiantes</span>
                            </div>
                        </div>

                        <div className='c pc100 p0'>
                            <div>
                                <input type="checkbox" name="" id="Personal instituciones públicas" className='mr-5 mt-3' />
                            </div>
                            <div>
                                <span className=''>Personal instituciones públicas</span>
                            </div>
                        </div>

                        <div className='c pc100 p0'>
                            <div>
                                <input type="checkbox" name="" id="Personal entidades sin ánimo de lucro" className='mr-5 mt-3' />
                            </div>
                            <div>
                                <span className=''>Personal entidades sin ánimo de lucro</span>
                            </div>
                        </div>

                        <div className='c pc100 p0'>
                            <div>
                                <input type="checkbox" name="" id="Personal experto" className='mr-5 mt-3' />
                            </div>
                            <div>
                                <span className=''>Personal experto</span>
                            </div>
                        </div>

                        <div className='c pc100 p0'>
                            <div>
                                <input type="checkbox" name="" id="Personal OISS" className='mr-5 mt-3' />
                            </div>
                            <div>
                                <span className=''>Personal OISS</span>
                            </div>
                        </div>

                        <div className='c pc100 p0'>
                            <div>
                                <input type="checkbox" name="" id="Personal organismos internacionales" className='mr-5 mt-3' />
                            </div>
                            <div>
                                <span className=''>Personal organismos internacionales</span>
                            </div>
                        </div>

                    </div>

                    <div className='ficha-col pc50 bl pr50'>
                    
                    <div className='c pc100 p0'>
                            <div>
                                <input type="checkbox" name="" id="Personal sector privado" className='mr-5 mt-3' />
                            </div>
                            <div>
                                <span className=''>Personal sector privado</span>
                            </div>
                        </div>

                    <div className='pc100 c p0'>
                            <div>
                                <input type="checkbox" name="" id="Público en general" className='mr-5 mt-3' />
                            </div>
                            <div>
                                <span className=''>Público en general</span>
                            </div>
                        </div>

                    <div className='c pc100 p0'>
                            <div>
                                <input type="checkbox" name="" id="Representantes gubernamentales" className='mr-5 mt-3' />
                            </div>
                            <div>
                                <span className=''>Representantes gubernamentales</span>
                            </div>
                        </div>
                
                        <div className='c pc100 p0'>
                            <div>
                                <input type="checkbox" name="" id="Representantes instituciones miembros de la OISS" className='mr-5 mt-3' />
                            </div>
                            <div>
                                <span className=''>Representantes instituciones miembros de la OISS</span>
                            </div>
                        </div>

                        <div className='c pc100 p0'>
                            <div>
                                <input type="checkbox" name="" id="Representantes instituciones públicas" className='mr-5 mt-3' />
                            </div>
                            <div>
                                <span className=''>Representantes instituciones públicas</span>
                            </div>
                        </div>

                        <div className='c pc100 p0'>
                            <div>
                                <input type="checkbox" name="" id="Representantes organismos internacionales" className='mr-5 mt-3' />
                            </div>
                            <div>
                                <span className=''>Representantes organismos internacionales</span>
                            </div>
                        </div>

                        <div className='c pc100 p0'>
                            <div>
                                <input type="checkbox" name="" id="Representantes sector privado" className='mr-5 mt-3' />
                            </div>
                            <div>
                                <span className=''>Representantes sector privado</span>
                            </div>
                        </div>
                    </div>
                </div>
       
        
                <div className='ficha-fila-standard'>
                    <div className='ficha-colPrincipal' style={{"minHeight" : "40px"}}>
                    <p>Número de participantes:</p>
                    
                    </div>
                    <div className='ficha-col br p0 pc30'>
                        <div className='pt3'>
                        <div className='bb c'><p>N.º total de participantes:</p></div>   
                        <div className='bb c'><p>N.º total de mujeres:</p></div>  
                        <div className='bb c'><p>N.º total de hombres:</p></div>
                        <div className=' c'><p>N.º total de otros:</p></div> 
                        </div>
                    </div>
                    <div className='ficha-col p0 remains'>
                        <div className='pt3'>
                        <div className='bb c'>{recupero.participantes[3]==0 ? "N/A" : recupero.participantes[3]}</div>   
                        <div className='bb c'>{recupero.participantes[3]==0 ? "N/A" : recupero.participantes[0]}</div>  
                        <div className='bb c'>{recupero.participantes[3]==0 ? "N/A" : recupero.participantes[1]}</div>
                        <div className=' c'>{recupero.participantes[3]==0 ? "N/A" : recupero.participantes[2]}</div> 
                        </div>
                    </div>
                </div>

                <div className='ficha-fila-standard'>
                    <div className='ficha-colPrincipal' style={{"minHeight" : "40px"}}>
                    <p>Número de ponentes:</p>
                    
                    </div>
                    <div className='ficha-col br p0 pc30'>
                        <div className='pt3'>
                        <div className='bb c'><p>N.º total de ponentes:</p></div>   
                        <div className='bb c'><p>N.º total de mujeres:</p></div>  
                        <div className='bb c'><p>N.º total de hombres:</p></div>
                        <div className=' c'><p>N.º total de otros:</p></div> 
                        </div>
                    </div>
                    <div className='ficha-col p0 remains'>
                        <div className='pt3'>
                        <div className='bb c'>{recupero.ponentes[3]==0 ? "N/A" : recupero.ponentes[3]}</div>   
                        <div className='bb c'>{recupero.ponentes[3]==0 ? "N/A" : recupero.ponentes[0]}</div>  
                        <div className='bb c'>{recupero.ponentes[3]==0 ? "N/A" : recupero.ponentes[1]}</div>
                        <div className=' c'>{recupero.ponentes[3]==0 ? "N/A" : recupero.ponentes[2]}</div> 
                        </div>
                    </div>
                </div>

                <div className='ficha-fila-standard'>
                    <div className='ficha-colPrincipal' style={{"minHeight" : "40px"}}>
                    <p>Visualizaciones totales:</p>
                    </div>
                    <div className='ficha-col remains centramiento'>
                    <p className=''>{recupero?.visualizaciones != 0? recupero.visualizaciones : "N/A"}</p>
                    </div>
                </div>

                <div className='ficha-fila-standard'>
                    <div className='ficha-colPrincipal' style={{"minHeight" : "40px"}}>
                    <p>Contribución al Plan Estratégico 2024-2030</p>
                    <p>OISS:</p>
                    </div>
                    <div className='ficha-col remains'>
                    {recupero.planEstratégico[0]} - {recupero.planEstratégico[1]}
                    </div>
                </div>

                <div className='ficha-fila-standard'>
                    <div className='ficha-colPrincipal' style={{"minHeight" : "40px"}}>
                    <p>Enfoques transversales:</p>
                    </div>
                    <div className='ficha-col remains'>
                    
                            <div className='c pc100 p0'>
                                <div>
                                    <input type="checkbox" name="" id="Enfoque de Género" className='mr-5 mt-3' />
                                </div>
                                <div>
                                    <span className=''>Enfoque de Género</span>
                                </div>
                            </div>

                            <div className='c pc100 p0'>
                                <div>
                                    <input type="checkbox" name="" id="Espacio accesible" className='mr-5 mt-3' />
                                </div>
                                <div>
                                    <span className=''>Espacio accesible</span>
                                </div>
                            </div>

                            <div className='c pc100 p0'>
                                <div>
                                    <input type="checkbox" name="" id="Huella de carbono reducida" className='mr-5 mt-3' />
                                </div>
                                <div>
                                    <span className=''>Huella de carbono reducida</span>
                                </div>
                            </div>
                    </div> 
                    </div>

                <div className='ficha-fila-standard'>
                    <div className='ficha-colPrincipal' style={{"minHeight" : "40px"}}>
                    <p>Fuentes de verificación adjuntados:</p>
                    </div>
                    <div className='ficha-col remains'>
                    <div className='c pc100 p0'>
                                <div>
                                    <input type="checkbox" name="" id="Encuestas" className='mr-5 mt-3' />
                                </div>
                                <div>
                                    <span className=''>Encuestas</span>
                                </div>
                            </div>
                    
                            <div className='c pc100 p0'>
                                <div>
                                    <input type="checkbox" name="" id="Fotografías" className='mr-5 mt-3' />
                                </div>
                                <div>
                                    <span className=''>Fotografías</span>
                                </div>
                            </div>

                            <div className='c pc100 p0'>
                                <div>
                                    <input type="checkbox" name="" id="Informes" className='mr-5 mt-3' />
                                </div>
                                <div>
                                    <span className=''>Informes</span>
                                </div>
                            </div>

                            <div className='c pc100 p0'>
                                <div>
                                    <input type="checkbox" name="" id="Listado asistencia" className='mr-5 mt-3' />
                                </div>
                                <div>
                                    <span className=''>Listado asistencia</span>
                                </div>
                            </div>

                            <div className='c pc100 p0'>
                                <div>
                                    <input type="checkbox" name="" id="Material gráfico y/o impreso" className='mr-5 mt-3' />
                                </div>
                                <div>
                                    <span className=''>Material gráfico y/o impreso</span>
                                </div>
                            </div>

                            <div className='c pc100 p0'>
                                <div>
                                    <input type="checkbox" name="" id="Nota de prensa" className='mr-5 mt-3' />
                                </div>
                                <div>
                                    <span className=''>Nota de prensa</span>
                                </div>
                            </div>

                            <div className='c pc100 p0'>
                                <div>
                                    <input type="checkbox" name="" id="Programa" className='mr-5 mt-3' />
                                </div>
                                <div>
                                    <span className=''>Programa</span>
                                </div>
                            </div>

                            <div className='c pc100 p0'>
                                <div>
                                    <input type="checkbox" name="" id="Vaciado de prensa" className='mr-5 mt-3' />
                                </div>
                                <div>
                                    <span className=''>Vaciado de prensa</span>
                                </div>
                            </div>
                    </div> 
                </div>

                <div className='ficha-fila-standard'>
                    <div className='ficha-colPrincipal' style={{"minHeight" : "40px"}}>
                    <p>Descripción de la actividad realizada:</p>
                    </div>
                    <div className='ficha-col remains pb20' style={{"minHeight" : "200px", "white-space" : "pre-wrap"}} 
                    dangerouslySetInnerHTML={{__html: cleanHtml}}>
                        
                    </div>
                </div>
        </div>

                <div className="separador mt-10"/>
    </div>  

    </div>

{/*TERMINA TABLA/CONTENIDO FICHA IMPRESION FOOTER//////////////////////////////////////////+*/}
</td>
    </tr>
    </tbody>
    <tfoot>
        <tr>
        <td>
            <div class="footer-space-impre">&nbsp;</div>
        </td>
        </tr>
    </tfoot>
    </table>
{/*-------------------------------------------------------------------*/}

</>

  )
}

export default FichaImpresión

