import React, { useState , useEffect } from "react";
import './ListadoActividadContainer.css';
import {useUserAuth} from '../../context/UserAuthContext';
import { collection, query, getDoc, getDocs, where, doc } from "firebase/firestore";
import { useParams , useNavigate} from "react-router-dom";
import db from '../../firebase';
import ListadoActividades from "../ListadoActividades/ListadoActividades";
import SkeletonFicha from "../SkeletonFicha/SkeletonFicha";
import Updating from "../Updating/Updating";


function ListadoActividadContainer({user,userNIVEL}) {
  console.log("userNIVEL")
  console.log(userNIVEL)


  const {codigosPlan, reload} = useUserAuth()
  const {YEAR,REG} = useParams()
  console.log(YEAR,REG)
  const navigate = useNavigate()
  const [fichas, setFichas] = useState([]);

  const [loading, setLoading] = useState(true)
  const [update, setUpdate] = useState(false)
  
  const nivelUsuarioS = JSON.parse(localStorage.getItem('nivelUsuario'));
  console.log("nivelUsuarioS reconocido en ListadoActividadContainer:")
  console.log(nivelUsuarioS)
  const [autorizado, setAutorizado] = useState(false)
 
  const [enCurso, setEncurso] = useState(false)
  const [hayCiapat, setHayCiapat] = useState(false)
  const [hayExternas, setHayExternas] = useState(false)
  const [hayFichaIncompleta, setHayFichaIncompleta] = useState(false)
  const [aniosUnicos, setAniosUnicos] = useState()

  const setReload1 = ""

  console.log(reload)
  console.log(codigosPlan)




  useEffect(() => {
    async function getFichas() {
        
        //setLoading(true)
            
        let arr = []
        let arrBotones = []
        var q
        var r

              if (REG != "CPTAR") {
      
                  q = query(collection(db, "repositorioFichas")/*,where("período", "array-contains", +YEAR)*/,where("tipoFicha", "==", "publicada"), where("delegación", "==", REG))

                  r = query(collection(db, "repositorioFichas")/*,where("período", "array-contains", +YEAR)*/,where("tipoFicha", "==", "encurso"), where("delegación", "==", REG))
                  /*const q = query(collection(db, "repositorioFichas"), where("tipoFicha", "!=", "publicada")/*,where("delegación", "==", REG))
                  ,where("periodos", "array-contains", 2025)
                  */
              } else {
                  q = query(collection(db, "repositorioFichas")/*,where("período", "array-contains", +YEAR)*/,where("tipoFicha", "==", "publicada"), where("organizadorDetalle", "==", "CIAPAT-AR"))

                  r = query(collection(db, "repositorioFichas")/*,where("período", "array-contains", +YEAR)*/,where("tipoFicha", "==", "encurso"), where("organizadorDetalle", "==", "CIAPAT-AR"))
              }
              

              let querySnapshot = await getDocs(q)
                
                querySnapshot.forEach(item => {
                console.log(item.data().período)
                  if (item.data().período.includes(+YEAR)){
                    arr.push(item.data())
                  }
                  arrBotones.push(item.data())
              })

              querySnapshot = await getDocs(r)
              
              querySnapshot.forEach(item => {
                if (item.data().período.includes(+YEAR)){
                  arr.push(item.data())
                }
                arrBotones.push(item.data())
              })


              
              //console.log("bajada firebase:")
              //console.log(querySnapshot)
              console.log("resultado del array:")
              /*hacer el sort por fecha final*/ 
              arr.sort((a,b) => (b.fechafinal > a.fechafinal) ? 1 : -1);
              /*luego hacer el sort por codigo, teniendo en cuenta los subpuntos numericos*/ 
              arr.sort((a, b) => a.CodContable.localeCompare(b.CodContable, undefined, { numeric: true }));
              //arr.sort((a,b) => (b.CodContable < a.CodContable) ? 1 : -1);

              setFichas(arr)
              console.log(arr);

              const hayEnCurso = arr.some(documento => documento.tipoFicha === "encurso");
              console.log("HAY ENCURSO?")
              console.log(hayEnCurso)
              setEncurso(hayEnCurso)

              const Ciapat = arr.some(documento => documento.organizadorDetalle === "CIAPAT-AR");
              console.log("HAY CIAPAT?")
              console.log(Ciapat)
              setHayCiapat(Ciapat)

              const Externas = arr.some(documento => documento.externa !== "" && documento.externa !== undefined);
              console.log("HAY EXTERNAS?")
              console.log(Externas)
              setHayExternas(Externas)

              const Incompletas = arr.some(documento => documento.descripción === "FICHA CON POCA INFORMACIÓN" || documento.descripción === "-");
              console.log("HAY INCOMPLETAS?")
              console.log(Incompletas)
              setHayFichaIncompleta(Incompletas)

              // buscar años únicos para generar botones de barra (2023-2030) - prueba
              const allYears = arrBotones.reduce((acc, doc) => {
                return acc.concat(doc.período);
              }, []);
              const filteredYears = allYears.filter(year => year >= 2024 && year <= 2030);
              const uniqueYears = [...new Set(filteredYears)]
              uniqueYears.sort((a, b) => a - b);
              console.log("Años unicos")
              console.log(uniqueYears)
              setAniosUnicos(uniqueYears)
          

              //Autorizado?
              //if (nivelUsuarioS.region === REG || nivelUsuarioS.administrador === true) <== ESTO ES PARA VER SOLO LAS FICHAS DE LA PROPIA REGION o ADMIN
              if (nivelUsuarioS?.region === REG || (nivelUsuarioS?.nivel !== undefined && nivelUsuarioS.nivel < 2) ) 
                    {setAutorizado(true)} else {setAutorizado(false)}
              
            setUpdate(false)        
            setLoading(false)
            
            
        }
        getFichas()

  }, [reload, YEAR])


  ///EVITAR PRIMERA CARGA USEFFECT YEARS UPDATING
  const [primeraVez, setPrimeraVez] = useState(true);

  useEffect(() => {
    if (!primeraVez) {
      // ... ejecutar código solo después de la primera renderización
      setUpdate(true)
    }
    setPrimeraVez(false);
  }, [YEAR]);
  



  const goBack = () => {
    navigate(-1);}




  return (
   <>
    {loading ? <SkeletonFicha/> 
              :
                autorizado ? 
                <div className="contenedor listadoActividad">
                  <ListadoActividades nivelUsuarioS = {nivelUsuarioS} user = {user} REG = {REG} YEAR = {YEAR} fichas = {fichas} setFichas={setFichas} loading = {loading} codigosPlan = {codigosPlan} enCurso = {enCurso} aniosUnicos ={aniosUnicos} hayCiapat = {hayCiapat} hayExternas = {hayExternas} hayFichaIncompleta = {hayFichaIncompleta}/>
                </div>
                :
                <div className="contenedor noAutorizado">
                  <h3>USUARIO NO AUTORIZADO</h3>
                  <i class="fa-solid fa-circle-left" onClick={goBack}></i>
                </div>
        }
      {update && <Updating/>}
    </>
  )
}

export default ListadoActividadContainer

//Filtrado de fichas a bajas
/*, where("editor", "==", (localuser.uid))*/

/*where("fichaTipo", "===", "publicada")*/