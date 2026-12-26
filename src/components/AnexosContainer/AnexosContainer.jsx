import React, { useState, useEffect } from "react";
import { collection, query, getDocs, where, doc, setDoc, deleteDoc } from "firebase/firestore";
import { Oval } from 'react-loader-spinner';
import db from '../../firebase';
import "./AnexosContainer.css";
import ScaleLoader from "react-spinners/ScaleLoader";


function AnexosContainer ({ fichaModal, setVermodalAnexos, nivelUsuarioS, REG }) {
  const [anexos, setAnexos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [upDrive, setUpDrive] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const IDanexo = fichaModal.id;


  
  const fetchURL = 'https://script.google.com/macros/s/AKfycbxOTPHNDGZyjYipfJsgilFdI5qlPmlg1mjGdwYGC8T6RXKeYl87YA_IrFgL5WNn-z1rew/exec'

  //const fetchURL = 'https://script.google.com/macros/s/AKfycbyetklzJy7m6-g8yMI4e1Y3wB23-Ur73lj2-o3etFUwvW49rN5bmuBbHHgyTFw3H_h4Lw/exec'

  //https://script.google.com/macros/s/AKfycbwd26P1HRFc-P_pP80ZIrYpypZw-jL0l4DHorA9y_RF82To8lEjdAvlOw3nIt5oIknU/exec (oissconosur)

  //https://script.google.com/macros/s/AKfycbzMOjMsI6jJcBW2x5u64riXiX9n4NNqxkMwnuK1TBJTG4K8TbUXEzRRzCMBJ457fgVw/exec (oissanexos)

  // Obtener anexos desde Firestore
  useEffect(() => {
    const obtenerAnexos = async () => {
      setLoading(true);
      const q = query(collection(db, "anexos"), where("idFicha", "==", IDanexo));
      const querySnapshot = await getDocs(q);
      const arrAnexos = querySnapshot.docs.map(doc => doc.data());
      setAnexos(arrAnexos);
      setLoading(false);
    };
    obtenerAnexos();
  }, [IDanexo]);


//// Renderizado de anexos
   const renderAnexos = () => {
    return anexos.map((anexo) => (
      <div key={anexo.id} className="anexosDiv">
        <p className="">{anexo.name}</p>
        <a href={anexo.url} target="_blank" rel="noopener noreferrer" title="abrir">
          <i className="fa-solid fa-up-right-from-square mr-10"/>
        </a>
        { ((nivelUsuarioS.nivel == 1 && REG == nivelUsuarioS.region) || nivelUsuarioS.administrador || fichaModal.creador[1] == nivelUsuarioS.userUID /*user.uid*/) &&
         <>
          <a href="#" onClick={() => eliminarArchivo(anexo.id)} title="eliminar">
            <i className="fa-regular fa-trash-can mr-10"/>
          </a>
         </>
         }
      </div>
    ));
  };



  const guardarArchivo = (e) => {
  const file = e.target.files[0];
  if (!file) return;

  setUpDrive(true);
  setIsProcessing(true);

  const reader = new FileReader();
  reader.readAsDataURL(file);
  reader.onload = async (e) => {
    const rawLog = reader.result.split(',')[1];

    const dataSend = {
      dataReq: {
        data: rawLog,
        name: file.name,
        type: file.type,
        idFicha: fichaModal.id
      },
      fname: "uploadFilesToGoogleDrive"
    };

    try {
      const response = await fetch(fetchURL, {
        method: "POST",
        // ✅ QUITAR mode: "no-cors"
        headers: {
          "Content-Type": "text/plain;charset=utf-8" // ✅ Esto evita el preflight OPTIONS
        },
        body: JSON.stringify(dataSend)
      });

      // ✅ Ahora SÍ podés leer el body
      const text = await response.text();
      console.log("Respuesta cruda de GAS:", text);
      
      const data = JSON.parse(text);
      console.log("Respuesta parseada:", data);

      setUpDrive(false);
      setIsProcessing(false); 
      
      // Acá ya tenés el objeto que devolvió doPost
      if (data.success) {
        setAnexos(prev => [...prev, data.data]);  // Actualiza el estado con el nuevo archivo
        console.log("Archivo subido con ID:", data.data.id);
        console.log("URL:", data.data.url);
        subirDataAnexoFirestore(data.data);
      }
      
    } catch (e) {
      console.error("Error en la subida:", e);
    } 
  };
};

/// Subir datos del anexo a Firestore
  async function subirDataAnexoFirestore(anexo) {
    try {
        const anexoRef = doc(db, "anexos", anexo.id);
        await setDoc(anexoRef, anexo);
        console.log("Anexo subido con éxito a FIRESTORE:", anexo);
    } catch (error) {
        console.error("Error al subir el anexo:", error);
    }
}

  // Eliminar archivo de Drive
  async function eliminarArchivo(fileId) {
  setUpDrive(true);
  setIsProcessing(true);

  const dataSend = {
    dataReq: { id: fileId },
    fname: "deleteFile"
  };

  try {
    const response = await fetch(fetchURL, {
      method: "POST",
      headers: {
        "Content-Type": "text/plain;charset=utf-8"
      },
      body: JSON.stringify(dataSend)
    });

    // 1. Verificamos que la respuesta HTTP sea 2xx antes de parsear
    if (!response.ok) {
      throw new Error("HTTP " + response.status + " " + response.statusText);
    }

    // 2. Leemos como texto primero (más seguro que .json() directo)
    const text = await response.text();
    console.log("Respuesta cruda de GAS:", text);

    // 3. Parseamos manualmente por si GAS devolvió algo raro
    let data;
    try {
      data = JSON.parse(text);
    } catch (parseError) {
      throw new Error("La respuesta no es JSON válido: " + text.substring(0, 200));
    }

    // 4. Verificamos el resultado del borrado
    if (data.deleted === true) {
      setAnexos(prev => prev.filter(anexo => anexo.id !== fileId));
      setUpDrive(false);
      setIsProcessing(false);
      console.log("Archivo eliminado de Drive:", fileId);
      
      // 5. Borramos de Firestore (asumiendo que es una promesa)
      await eliminarArchivoFirestore(fileId);
      
    } else {
      console.warn("GAS no confirmó el borrado:", data);
      // Podrías mostrar un toast/alerta aquí al usuario
    }

  } catch (error) {
    console.error("Error al eliminar archivo:", error);
    // Idealmente, mostrar un mensaje de error al usuario

  } finally {
    // ⚠️ Esto SIEMPRE se ejecuta, sin importar éxito o error
    setUpDrive(false);
    setIsProcessing(false);
  }
}


  // Eliminar archivo de Firestore y del listado
  const eliminarArchivoFirestore = async (fileId) => {
    //setUpDrive(true);
    //setIsProcessing(true);
    try {
      await deleteDoc(doc(db, "anexos", fileId));
      //setAnexos(prev => prev.filter(anexo => anexo.id !== fileId));  // Elimina del estado
      console.log("doc eliminado de Firestore con ID:", fileId);
    } catch (error) {
      console.error("Error al eliminar:", error);
    } finally {
      setUpDrive(false);
      setIsProcessing(false);
    }
  };

 



  return (
    <div className='anexosCont'>
      <div id='contenedorAnexos'>
        {loading ? (
          <div className="spinnerRound">
            <Oval height={40} width={80} color="#4fa94d" strokeWidth={9}/>
          </div>
        ) : renderAnexos()}
      </div>

      { ((nivelUsuarioS.nivel == 1 && REG == nivelUsuarioS.region) || nivelUsuarioS.administrador || fichaModal.creador[1] == nivelUsuarioS.userUID /*user.uid*/) &&
       <>                                                        
        {!upDrive ? (

          <>
            <label htmlFor="fileInput" className="buttonNew minW170">Subir archivo</label>
            <input type="file" id="fileInput" hidden accept="*" onChange={guardarArchivo}/>
          </>
        ) : (
          <div className='buttonUp minW170'>
            <ScaleLoader color="#ffffff" height={10} margin={2} radius={0}/>
          </div>
        )}
      </>
    }

      {/* Overlay invisible */}
      {isProcessing && (
          <div className="invisible-overlay" 
               onClick={(e) => e.stopPropagation()}
          />
        )}
    </div>
  );
};

export default AnexosContainer;


