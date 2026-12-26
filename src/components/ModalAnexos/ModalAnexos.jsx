import React, { useEffect, useState } from 'react'
import './ModalAnexos.css'
import { Link, useParams , useNavigate , useLocation } from "react-router-dom";
import {useUserAuth} from '../../context/UserAuthContext';
import ScaleLoader from "react-spinners/ScaleLoader"; 
import AnexosContainer from '../AnexosContainer/AnexosContainer';
import Anexos from "../Anexos/Anexos";

function ModalAnexos ({setVermodalAnexos, fichaModal, nivelUsuarioS, REG}) {


  return (
    <div id="miModal" className="modal">
                <div className="modal-contenido">
                    <div className="cabeceraModal">
                        <h2>Anexos</h2>
                        <Link to="#"><i className="fas fa-times close cerrar" onClick={()=>setVermodalAnexos(false)}></i></Link>
                    </div>
                    <hr className="divisorModal" />
                    <div className="mensajeModal">
                        <p>Aquí puede ver y subir al repositorio los adjuntos de la actividad '{fichaModal.titulo}'</p>
                    </div>

                    <AnexosContainer setVermodalAnexos = {setVermodalAnexos} fichaModal = {fichaModal} REG ={REG} nivelUsuarioS = {nivelUsuarioS} />
                </div>  
    </div>
  )
}

export default ModalAnexos
