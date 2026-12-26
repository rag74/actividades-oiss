import React, { useState , useEffect } from "react";
import './EstadisticasContainer'
import {useUserAuth} from '../../context/UserAuthContext';
import { collection, query, getDoc, getDocs, where, doc } from "firebase/firestore";
import { useParams , useNavigate , useLocation} from "react-router-dom";
import db from '../../firebase';
import Estadisticas from "../Estadisticas/Estadisticas";
import SkeletonFicha from "../SkeletonFicha/SkeletonFicha";
import EstadisticasComp from "../EstadisticasComp/EstadisticasComp";
import PrintWrapper from "../PrintWrapper/PrintWrapper";



function EstadisticasContainer ({user,userNIVEL}) {
  console.log("userNIVEL")
  console.log(userNIVEL)

  const {codigosPlan, reload, generarStats, generarStatsComp, numeroALetras, OISSCentro} = useUserAuth()
  const {REG, STATS, YEAR} = useParams()
  console.log("YEAR: "+YEAR)
  const navigate = useNavigate()
  const location = useLocation()
  const [fichas, setFichas] = useState([]);
  const [loading, setLoading] = useState(true)
  const nivelUsuarioS = JSON.parse(localStorage.getItem('nivelUsuario'));
  console.log(nivelUsuarioS)
  const [autorizado, setAutorizado] = useState(false)


  console.log(reload)
  console.log(codigosPlan)

  useEffect(() => {
    async function getFichas() {
            
        let arr = [] 
        var eq = "=="
        var querySnapshot

        if (YEAR !== undefined){
          var q = query(collection(db, "repositorioFichas"), where("tipoFicha", "==", "publicada"), where("período", "array-contains", Number(YEAR)))
          querySnapshot = await getDocs(q);
          } else {
          var q = query(collection(db, "repositorioFichas"), where("tipoFicha", "==", "publicada"))
          querySnapshot = await getDocs(q);
          }
          


              //FILTRADO POR REGION (SI ES "OISS", se envia todo)
              querySnapshot.forEach(item => {
                  if (REG === "OISS" && item.data().CodContable !== "S/C") {
                    arr.push(item.data())
                  } else {
                    if (item.data().delegación == REG && item.data().CodContable !== "S/C")
                    arr.push(item.data())
                  } 
              })


             if (YEAR != undefined) {

             }
              
              console.log("bajada firebase:")
              console.log(querySnapshot)
              console.log("resultado del array:")
              /*hacer el sort por fecha final*/ 
              arr.sort((a,b) => (b.fechafinal > a.fechafinal) ? 1 : -1);
              /*luego hacer el sort por codigo*/ 
              arr.sort((a,b) => (b.CodContable < a.CodContable) ? 1 : -1);
              console.log(arr);
              
              setFichas(arr);
              //TRUCO PARA QUE SE CARGUE EL COMPONENTE SI NO ESTÁ AUTORIZADO - CONTAINS ANUARIO
                if (!location.pathname.includes('ANUARIO')) {
                    if (nivelUsuarioS?.region === REG || nivelUsuarioS?.administrador === true) 
                          {setAutorizado(true)} else {setAutorizado(false)}
                } else {
                  setAutorizado(true)
                }
              
            setLoading(false)
            
        }
        getFichas()

  }, [reload,YEAR])
  

  const goBack = () => {
    navigate(-1);}

  return (
   <PrintWrapper orientation="landscape" margin="0.8cm">
      {loading ? <SkeletonFicha/> 
              :
                !autorizado ? 
                <div className="contenedor noAutorizado">
                  <h3>USUARIO NO AUTORIZADO</h3>
                  <i class="fa-solid fa-circle-left" onClick={goBack}></i>
                </div>
                :

               STATS == "stats" ? 
                  <Estadisticas nivelUsuarioS = {nivelUsuarioS} user = {user} REG = {REG} fichas = {fichas} loading = {loading} codigosPlan = {codigosPlan} generarStats = {generarStats} numeroALetras = {numeroALetras} OISSCentro = {OISSCentro} YEAR = {YEAR}/>
               
                :

                STATS == "statscomp" &&

                
                   <EstadisticasComp nivelUsuarioS = {nivelUsuarioS} user = {user} REG = {REG} fichas = {fichas} loading = {loading} codigosPlan = {codigosPlan} generarStats = {generarStats} generarStatsComp = {generarStatsComp} numeroALetras = {numeroALetras} OISSCentro = {OISSCentro} YEAR = {YEAR}/>
               
              
          }
   </PrintWrapper>
  )
}


export default EstadisticasContainer

