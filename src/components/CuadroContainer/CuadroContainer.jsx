import React, { useState , useEffect } from "react";
import './CuadroContainer.css'
import {useUserAuth} from '../../context/UserAuthContext';
import { collection, query, getDoc, getDocs, where, doc } from "firebase/firestore";
import { useParams , useNavigate , useLocation} from "react-router-dom";
import db from '../../firebase';
import Cuadro from '../Cuadro/Cuadro'
import SkeletonFicha from "../SkeletonFicha/SkeletonFicha";
import Updating from "../Updating/Updating";
import PrintWrapper from "../PrintWrapper/PrintWrapper";


function CuadroContainer ({user,userNIVEL}) {
  console.log("userNIVEL")
  console.log(userNIVEL)

  const {codigosPlan, reload} = useUserAuth()
  const {YEAR,REG} = useParams()
  console.log(YEAR,REG)
  const navigate = useNavigate()
  const location = useLocation()
  
  const [fichas, setFichas] = useState([]);

  const [loading, setLoading] = useState(true)
  const [update, setUpdate] = useState(false)

  const nivelUsuarioS = JSON.parse(localStorage.getItem('nivelUsuario'));
  console.log(nivelUsuarioS)
  const [autorizado, setAutorizado] = useState(false)

  const [enCurso, setEncurso] = useState(false)
  const [hayCiapat, setHayCiapat] = useState(false)
  const [hayExternas, setHayExternas] = useState(false)
  const [hayFichaIncompleta, setHayFichaIncompleta] = useState(false)
  
  const [aniosUnicos, setAniosUnicos] = useState()


  console.log(reload)
  console.log(codigosPlan)

  useEffect(() => {
    async function getFichas() {
            
      let arr = []
      let arrBotones = []
      
      
              const q = query(collection(db, "repositorioFichas"), where("tipoFicha", "==", "publicada"), where("delegación", "==", REG))

              const r = query(collection(db, "repositorioFichas"), where("tipoFicha", "==", "encurso"), where("delegación", "==", REG))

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

              
              console.log("bajada firebase:")
              console.log(querySnapshot)
              console.log("resultado del array:")
              /*hacer el sort por fecha final*/ 
              
              arr.sort((a,b) => (b.fechafinal > a.fechafinal) ? 1 : -1);
              /*luego hacer el sort por codigo, teniendo en cuenta el numerico de los subpuntos*/ 
              arr.sort((a, b) => a.CodContable.localeCompare(b.CodContable, undefined, { numeric: true }));
              //arr.sort((a,b) => (b.CodContable < a.CodContable) ? 1 : -1);
              console.log(arr);
              
              setFichas(arr);
              //setLoading(false)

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

              const Incompletas = arr.some(documento => documento.descripción === "FICHA CON POCA INFORMACIÓN");
              console.log("HAY INCOMPLETAS?")
              console.log(Incompletas)
              setHayFichaIncompleta(Incompletas)

              // buscar años únicos para botones (2024-2030)
              const allYears = arrBotones.reduce((acc, doc) => {
                return acc.concat(doc.período);
              }, []);
              const filteredYears = allYears.filter(year => year >= 2023 && year <= 2030);
              const uniqueYears = [...new Set(filteredYears)]
              console.log("Años unicos")
              console.log(uniqueYears)
              setAniosUnicos(uniqueYears)
          
               //TRUCO PARA QUE SE CARGUE EL COMPONENTE SI NO ESTÁ AUTORIZADO - CONTAINS ANUARIO
               if (!location.pathname.includes('ANUARIO')) {
                if (nivelUsuarioS?.region === REG || nivelUsuarioS?.administrador === true) 
                      {setAutorizado(true)} else {setAutorizado(false)}
            } else {
              setAutorizado(true)
            }

              
            setUpdate(false)   
            setLoading(false)
            
        }
        getFichas()

  }, [reload,YEAR])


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
   <PrintWrapper orientation="landscape" margin="0.8cm">
      {loading ? <SkeletonFicha/>  
                :
                  autorizado ? 
                  <div className="contenedorCuadro">
                    <Cuadro nivelUsuarioS = {nivelUsuarioS} user = {user} REG = {REG} YEAR = {YEAR} fichas = {fichas} loading = {loading} codigosPlan = {codigosPlan} enCurso = {enCurso} hayCiapat = {hayCiapat} hayExternas = {hayExternas} hayFichaIncompleta={hayFichaIncompleta} aniosUnicos ={aniosUnicos} />
                  </div>
                  :
                  <div className="contenedor noAutorizado">
                    <h3>USUARIO NO AUTORIZADO</h3>
                    <i class="fa-solid fa-circle-left" onClick={goBack}></i>
                  </div>
          }

      {update && <Updating/>}
    </PrintWrapper>
  )
}

export default CuadroContainer