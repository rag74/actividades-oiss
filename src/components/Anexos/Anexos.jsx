import React from 'react'
import { useEffect, useState } from "react"
import "./Anexos.css"
import { getFirestore, doc, setDoc , deleteDoc } from "firebase/firestore";
import db from '../../firebase';
import ScaleLoader from "react-spinners/ScaleLoader"; 
import { Link, useNavigate } from 'react-router-dom';
import { set } from 'firebase/database';

function Anexos({fichaModal, anexosEncontrados, divAnexos, setAnexosEncontrados}) {

  console.log(divAnexos)

  useEffect(() => {
    const elementosEliminar = document.querySelectorAll('[title="eliminar"]');
    elementosEliminar.forEach(elemento => {
      elemento.onclick = () => eliminarArchivo(elemento.dataset.id); // Asumiendo que tienes un data-id
    });
  }, [divAnexos]);

const [upDrive, setupDrive] = useState(false)

const fetchURL = 'www.google.com' // Cambia esto por la URL de tu script de Google Apps Script

//const fetchURL = 'https://script.google.com/macros/s/AKfycbzu7u0KBr60rbwfo_Q0ra4n7EHhhh1aLGb-9swLfqc7ZJS4FkA2ckCj539UzbovuDLXpg/exec'

//const fetchURL =  'https://script.google.com/macros/s/AKfycbwd26P1HRFc-P_pP80ZIrYpypZw-jL0l4DHorA9y_RF82To8lEjdAvlOw3nIt5oIknU/exec'

    function guardarArchivo(e) {
        var file = e.target.files[0] //the file
        setupDrive(true)
        var reader = new FileReader() //this for convert to Base64 
        reader.readAsDataURL(e.target.files[0]) //start conversion...
        reader.onload = function (e) { //.. once finished..
          var rawLog = reader.result.split(',')[1]; //extract only thee file data part
          var dataSend = { dataReq: { data: rawLog, name: file.name, type: file.type }, fname: "uploadFilesToGoogleDrive" }; //preapre info to send to API
          fetch(fetchURL, //your AppsScript URL
            { method: "POST", body: JSON.stringify(dataSend) }) //send to Api
            .then(res => res.json()).then((a) => {
              a.idFicha = fichaModal.id
              console.log(a)
              subirDataAnexoFirestore(a)
              agregarDataAnexo(a)
              setupDrive(false)  //See response
            }).catch(e => console.log(e)) // Or Error in console
        }
      }



    function eliminarArchivo(fileId) {
        setupDrive(true)
        // Datos a enviar a la función GAS
        const dataSend = {
          dataReq: { id: fileId },
          fname: "deleteFile"
        };
      
        // Petición fetch
        fetch(fetchURL, {
          method: "POST",
          body: JSON.stringify(dataSend)
        })
        .then(res => res.json())
        .then(data => {
          console.log(data);
          // Manejar la respuesta. Por ejemplo, mostrar un mensaje de éxito o error
          if (data.deleted) {
            setupDrive(false)
            console.log("Archivo eliminado de Drive");
            // Aquí puedes actualizar tu interfaz de usuario para reflejar el cambio
            eliminarDocumento(fileId)
            // Eliminar el div correspondiente al archivo eliminado
            const divAEliminar = document.getElementById(fileId);
            if (divAEliminar) {
                divAEliminar.remove();
            }
          } else {
            setupDrive(false)
            console.log("Error al eliminar el archivo");
          }
        })
        .catch(error => {
          console.error("Error en la petición:", error);
        });
      }



      function agregarDataAnexo(array) {
        console.log(array)
        
        const nuevoDiv = crearElementoDIV(array)
        
        nuevoDiv.classList.add('anexosDiv'); // Añadir una clase (opcional)
        // Puedes añadir más atributos o estilos aquí
      
        const contenedor = document.getElementById('contenedorAnexos'); // Obtener el contenedor
        contenedor.appendChild(nuevoDiv);
        //return nuevoDiv;
      }
      
      function crearElementoDIV(archivo) {
        // Crear los elementos
        const div = document.createElement('div');
        div.className = 'contprueba';
        div.id = archivo.id
      
        const p = document.createElement('p');
        p.className = 'mr-10';
        p.textContent = archivo.name;
      
        const linkAbrir = document.createElement('a');
        linkAbrir.href = archivo.url;
        linkAbrir.target = '_blank';
        linkAbrir.title = 'abrir';
        const iconAbrir = document.createElement('i');
        iconAbrir.className = 'fa-solid fa-up-right-from-square mr-10 mt-5';
        linkAbrir.appendChild(iconAbrir);
      
        const linkEliminar = document.createElement('a');
        linkEliminar.href = '#';
        linkEliminar.title = 'eliminar';
        linkEliminar.addEventListener('click', () => eliminarArchivo(archivo.id));
        const iconEliminar = document.createElement('i');
        iconEliminar.className = 'fa-regular fa-trash-can mr-10 mt-5';
        linkEliminar.appendChild(iconEliminar);
      
        // Agregar los elementos al div principal
        div.appendChild(p);
        div.appendChild(linkAbrir);
        div.appendChild(linkEliminar);
      
        return div;
      }

async function subirDataAnexoFirestore(anexo) {
        try {
            const anexoRef = doc(db, "anexos", anexo.id);
            await setDoc(anexoRef, anexo);
            console.log("Anexo subido con éxito");
        } catch (error) {
            console.error("Error al subir el anexo:", error);
        }
    }

async function eliminarDocumento(fileId) {
      try {
        const documentoRef = doc(db, 'anexos', fileId); // Reemplaza 'tuColeccion' con el nombre de tu colección
        await deleteDoc(documentoRef);
        console.log('Documento eliminado con éxito sw FIRESTORE');
      } catch (error) {
        console.error('Error al eliminar el documento:', error);
      }
    }

    async function subirDataAnexoFirestore(anexo) {
      try {
          const anexoRef = doc(db, "anexos", anexo.id);
          await setDoc(anexoRef, anexo);
          console.log("Anexo subido con éxito");
      } catch (error) {
          console.error("Error al subir el anexo:", error);
      }
  }

  return (
    <div className='anexosCont'>
        <div id='contenedorAnexos'>
          {/* Mapea los anexos directamente en JSX */}
          {divAnexos}
         
        </div>
        {!upDrive ? 
            <>
                <label htmlFor="fileInput" className="buttonNew minW170">Subir archivo</label>
                <input type="file" accept="application/pdf" id="fileInput" style={{display: "none"}} onChange={(e) => guardarArchivo(e)} />
            </>
              :
                <div className={`buttonUp minW170`}><ScaleLoader color="#ffffff" height={10} margin={2} radius={0} speedMultiplier={1}/></div>
        
        }

    </div>
  )

}

export default Anexos
