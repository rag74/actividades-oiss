import React, { useState , useEffect } from "react";
import './FichaImpresiónContainer.css';
import {useUserAuth} from '../../context/UserAuthContext';
import { doc, setDoc, updateDoc, getDoc } from "firebase/firestore";
import { useParams , useNavigate} from "react-router-dom";
import FichaImpresión from "../FichaImpresión/FichaImpresión";
import db from '../../firebase';
import SkeletonFicha from "../SkeletonFicha/SkeletonFicha";
import PrintWrapper from "../PrintWrapper/PrintWrapper";


function FichaImpresiónContainer({user,userNIVEL}) {

  const {admin} = useUserAuth();
  const {REG, ID} = useParams()
  const navigate = useNavigate()
  const [recupero, setRecupero] = useState()
  const [loading, setLoading] = useState(true)

    const nivelUsuarioS = JSON.parse(localStorage.getItem('nivelUsuario'));

    /*console.log("ActividadContainer")
    console.log(user)
    console.log(user.uid)
    console.log(userNIVEL)
    console.log(REG)
    console.log(ID)*/

    const [autorizado, setAutorizado] = useState(false)

    /*SCROLL TO TOP*/
    useEffect(() => {
      window.scrollTo(0, 0);
    }, [])

    useEffect(() => {
       async function getDocumento(){
        if(ID!=null){
          const docRef = doc(db, "repositorioFichas", ID);
          const docSnap = await getDoc(docRef);
          
          if (docSnap.exists()) {
            console.log("EXISTE!")
            console.log(docSnap.data())
            setRecupero(docSnap.data())
          }
          setLoading(false)
        }
        if (nivelUsuarioS?.region === REG || nivelUsuarioS?.administrador === true) 
        {setAutorizado(true)} else {setAutorizado(false)}
        setLoading(false)
      
      }
      getDocumento()

      
          
    }, [])
    
    const goBack = () => {
      navigate(-1);}


    return (
      <PrintWrapper orientation="portrait" margin="0.8cm">
        {loading ? <SkeletonFicha/> 
                :
                  <div className="contenedor">
                    <FichaImpresión nivelUsuarioS = {nivelUsuarioS} user = {user} REG = {REG} recupero = {recupero} loading ={loading}/>
                  </div>
          }
  
      </PrintWrapper>
    
    );
  }

  export default FichaImpresiónContainer;
