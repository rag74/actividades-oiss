import React, { useEffect, useState } from 'react'
import './ModalNombre.css'
import { Link, useParams , useNavigate , useLocation } from "react-router-dom";
import {useUserAuth} from '../../context/UserAuthContext';
import ScaleLoader from "react-spinners/ScaleLoader"; 

function ModalNombre ({modaltipo, fichaModal, setVermodalNombre, fichas, REG, user, setModaltipo}) {

  console.log(modaltipo)
  console.log(fichas)
  console.log(fichaModal)
  
  const {guardarCodigoContable,guardarNombreCorto,eliminarFicha,obtenerCodigoPais} = useUserAuth()

  const [modaltitle, setModaltitle] = useState()
  const [modalmessage, setModalmessage] = useState()
  const [buttonmessage, setButtonmessage] = useState()
  const [buttonColor, setbuttonColor] = useState()
  const [linkmodal, setLinkmodal] = useState()
  const [closemodal, setClosemodal] = useState("")
  const [textoFinal, settextoFinal] = useState("")
  const [uploadButton, setuploadButton] = useState(false)

  //const nombreCortoTotal = fichaModal.CodContable+'_'+fichaModal.tipo[0]+'_'+fichaModal.nombreCorto+'_'+fichaModal.país.substring(0, 2).toUpperCase()

  const navigate = useNavigate()

  useEffect(() => {
    switch (modaltipo){
        case "nombreCorto":
            setModaltitle("Establecer nombre corto")
            setModalmessage(`Seleccionar un nombre corto para la actividad "${fichaModal.titulo}", de no más de 30 caracteres. Luego el sistema agregara delante su código contable, tipo, e iniciales del país por detrás`)
            setButtonmessage("Subir")
            setLinkmodal("#")
            setClosemodal("#")
            break;
            
            
           
        case "cambiarNombre":
            setModaltitle("Modificar nombre corto")
            setModalmessage(`La actividad ya cuenta con nombre corto establecido: "${fichaModal.nombreCorto}". Puede igualmente cambiarlo por otro de no más de 40 caracteres. Luego el sistema agregara delante su código contable, tipo, e iniciales del país por detrás`)
            setButtonmessage("Subir")
            setLinkmodal("#")
            setClosemodal("#")
            break;
 

        case "nombreCambiado":
            setModaltitle("Nombre corto modificado!")
            setModalmessage(`Quedo establecido el nombre corto de la actividad de la siguiente manera:`)
            setButtonmessage("OK")
            setLinkmodal("#")
            setClosemodal("#")
            break;
    
        case "nombreSubido":
            setModaltitle("Nombre corto fijado")
            setModalmessage(`Quedo establecido el nombre corto de la actividad de la siguiente manera:`)
            setButtonmessage("OK")
            setLinkmodal("#")
            setClosemodal("#")
            break;

        case "errorSubida":
            setModaltitle("Error")
            setModalmessage()
            setButtonmessage("Cerrar")
            setLinkmodal("#")
            break;
      }

  }, [modaltipo])
  

  const handleEliminar = async ()=> {
    var espera
    var editor = [user.email,user.uid]
    var tipoFicha = "eliminada"
    var modificación = Date.now()
    const idFicha = fichaModal.id+'-'+fichaModal.creado
    const estadoFicha = {
        tipoFicha,
        editor,
        modificación
    }

    setuploadButton(true)
    espera = await eliminarFicha(estadoFicha,idFicha)
    console.log("eliminada???")
    console.log(espera)
    if (espera === true) {
        setButtonmessage("Cerrar")
        setModaltitle("Ficha eliminada correctamente.")
        setuploadButton(false)
    }

  }


  const handleNombre = async ()=> {
    var nombreCorto = document.getElementById("nombreCorto").value
    nombreCorto = nombreCorto.trim();
    nombreCorto = nombreCorto.replace(/\s+/g, '_');
    console.log(nombreCorto)
    var verificar = verifyLength(nombreCorto)
    var espera


    if (verificar === "OK"){

        var editor = [user.email,user.uid]
        fichaModal.CodContable = eliminarUltimoPunto(fichaModal.CodContable)
        
        var paisISO = obtenerCodigoPais(fichaModal.país)

        var nombreCortoTotal = fichaModal.CodContable+'_'+fichaModal.tipo[0]+'_'+nombreCorto

        if (paisISO != "ERRor") {
                settextoFinal(nombreCortoTotal+'_'+paisISO)}
                else {
                settextoFinal(nombreCortoTotal)
                }


        var modificación = Date.now()

        const nombCortoSubir = {
                nombreCorto,
                editor,
                modificación
            }

        const idFicha = fichaModal.id+'-'+fichaModal.creado 

        setuploadButton(true)

        espera = await guardarNombreCorto(nombCortoSubir,idFicha)
        //accion despues de subida codigo
        console.log("actualizado???")
        console.log(espera)
        if (espera === true) {
            switch (modaltipo){
                case "nombreCorto":
                    setuploadButton(false)
                    setModaltipo("nombreSubido")
                break;
                case "cambiarNombre":
                    setuploadButton(false)
                    setModaltipo("nombreCambiado")
                break;
            }
        }
       } 
        else 
        {
        let element = document.getElementById("nombreCorto");
        element.classList.add("error-class");
       }
       
    }
 

  const verifyLength = (nombreCorto)=> {
    var mensaje = "OK"
    if ( nombreCorto.length > 5 ){
        console.log("codigo verificado")
    } else {
        mensaje = "no cumple el número minimo de caracteres"
    }
    return mensaje
  }

 

  const removeError = e => {
    console.log(e.target)
    console.log(e.target.classList.value)
    if (e.target.classList.value.indexOf("error-class") || e.target.classList.value == "error-class"){e.target.classList.remove("error-class")}
    const parentDiv = e.target.parentElement;
    const grandparentDiv = parentDiv.parentElement
    grandparentDiv.classList.remove("error-class");
  };

 


  function eliminarUltimoPunto(cadena) {
    // Eliminamos el punto final si existe
        if (cadena.endsWith('.')) {
            return cadena.slice(0, -1); // O puedes usar cualquiera de los otros métodos
        } else {
            return cadena; // Si no termina en punto, devuelve la cadena original
        }
    }

  return (
    <div id="miModal" className="modal">
                <div className="modal-contenido">
                    <div className="cabeceraModal">
                        <h2>{modaltitle}</h2>
                        <Link to={closemodal}><i className="fas fa-times close cerrar" onClick={()=>setVermodalNombre(false)}></i></Link>
                    </div>
                    <hr className="divisorModal" />
                    <div className="mensajeModal">
                        <p>{modalmessage}</p>
                    </div>

                    { buttonmessage == "OK"  ? 
                    <div className='tcenterName'>{textoFinal}</div> : buttonmessage !== "Cerrar" && buttonmessage !== "ELIMINAR" && <div className='tcenter'><input type="text" maxlength="80" className='inputNombre'id='nombreCorto' onBlur={removeError}/></div> 
                    }

                    { uploadButton ? 
                        <Link to={linkmodal}><div className={`buttonModal ${buttonColor}`}><ScaleLoader color="#ffffff" height={10} margin={2} radius={0} speedMultiplier={1}/></div></Link> 
                        :
                        <Link to={linkmodal}><div className={`buttonModal ${buttonColor}`} onClick={buttonmessage == "OK" || buttonmessage == "Cerrar" ? ()=>{setVermodalNombre(false)} : buttonmessage === "Subir" ? ()=>handleNombre() : ()=>{}}>{buttonmessage}</div></Link>
                    }
                </div>  
    </div>
  )
}

export default ModalNombre

//setVermodal(true)


//<Link to={linkmodal}><div className={`buttonModal ${buttonColor}`} onClick={buttonmessage == "OK" || buttonmessage == "Cerrar" ? ()=>{setVermodalNombre(false)} : buttonmessage === "Subir" ? ()=>handleNombre() :  ()=>handleEliminar()}>{buttonmessage}</div></Link>