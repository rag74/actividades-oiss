// ListadoActividadesPrint.jsx
import React, { useEffect, useContext, useState , useRef } from 'react';
import { useParams , useNavigate} from "react-router-dom";
import { collection, query, getDoc, getDocs, where, doc } from "firebase/firestore";
import db from '../../firebase';
import FichaImpresiónMultiple from '../FichaImpresión/FichaImpresiónMultiple';
import SkeletonFicha from "../SkeletonFicha/SkeletonFicha";
import {useUserAuth} from '../../context/UserAuthContext';
import './ListadoActividadesPrint.css';

function ListadoActividadesPrint ({user,userNIVEL}) {

  const impresionDisparada = useRef(false); // Al principio del componente

  const [loading, setLoading] = useState(true)
  const [fichas, setFichas] = useState([]);
  const {YEAR,REG} = useParams()
  const nivelUsuarioS = JSON.parse(localStorage.getItem('nivelUsuario'));
  console.log("nivelUsuarioS")
  console.log(nivelUsuarioS)
  console.log("user")
  console.log(user)
  console.log("userNIVEL")
  console.log(userNIVEL)


  useEffect(() => {
    async function getFichas() {

      // --- NUEVA LÓGICA DE DETECCIÓN ---
    const fichasGuardadas = localStorage.getItem('fichas_filtradas_print');
    
    if (fichasGuardadas) {
    const parsedFichas = JSON.parse(fichasGuardadas);
    setFichas(parsedFichas);
    setLoading(false);
    
    // Solo disparamos la impresión si no se hizo ya
    if (!impresionDisparada.current) {
        impresionDisparada.current = true;
        ejecutarImpresion();
    }
    return;
}
    // --- FIN NUEVA LÓGICA ---//
            
 // Tu lógica original de Firebase (se ejecuta si no hay filtro previo)
    let arr = [];
    var q;
    if (REG !== "CPTAR") {
      q = query(collection(db, "repositorioFichas"), where("tipoFicha", "==", "publicada"), where("delegación", "==", REG));
    } else {
      q = query(collection(db, "repositorioFichas"), where("tipoFicha", "==", "publicada"), where("organizadorDetalle", "==", "CIAPAT-AR"));
    }

    let querySnapshot = await getDocs(q);
    querySnapshot.forEach(item => {
      if (item.data().período.includes(+YEAR)) {
        arr.push(item.data());
      }
    });

    arr.sort((a, b) => (b.fechafinal > a.fechafinal) ? 1 : -1);
    arr.sort((a, b) => a.CodContable.localeCompare(b.CodContable, undefined, { numeric: true }));

    setFichas(arr);
    setLoading(false);
    ejecutarImpresion();
  }


  getFichas();

  
},[]);

function ejecutarImpresion() {
    setTimeout(() => {
      window.print();
      localStorage.removeItem('fichas_filtradas_print'); // Limpiar DESPUÉS de imprimir
      window.close();
    }, 1000);
  }


  return (
      <>
      {loading ? 
        
        <SkeletonFicha/> 
        :
        
          <div className="print-container">
            {fichas.map((indexFichas, index) => (
              <div key={index} className="page-break-print">
                <FichaImpresiónMultiple
                  nivelUsuarioS={nivelUsuarioS}
                  user={user}
                  REG={REG}
                  recupero={indexFichas}
                  loading={loading}
                  fichaIndex={index}
                />
              </div>
            ))}
            
          </div>
      
      }
    </>
    )
  }

export default ListadoActividadesPrint