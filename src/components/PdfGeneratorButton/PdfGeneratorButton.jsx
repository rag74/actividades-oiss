import React, { useRef, useEffect, useState, useContext } from 'react';
import { useReactToPrint } from 'react-to-print';
import FichaImpresiónMultiple from '../FichaImpresión/FichaImpresiónMultiple';
import './PdfGeneratorButton.css';
import {useUserAuth} from '../../context/UserAuthContext';
import { use } from 'react';

const PdfGeneratorButton = ({ recuperos, REG, YEAR }) => {
  const { fichasPrint, setFichasPrint } = useUserAuth()
  const printWindowRef = useRef(null);
    // 1. Filtramos por 'publicada' sobre el array que ya viene filtrado por fecha desde el padre
  const filteredRecuperos = recuperos.filter(recupero => recupero.tipoFicha === "publicada");
  

  

const handlePrint = () => {

  if (filteredRecuperos.length === 0) {
    alert("No hay fichas publicadas para imprimir");
    return;
  }

  // 2. GUARDAR EN LOCALSTORAGE: Así la nueva pestaña puede leerlas
  localStorage.setItem('fichas_filtradas_print', JSON.stringify(filteredRecuperos));

  // 3. Abrir la pestaña
  printWindowRef.current = window.open(`/print-fichas/${YEAR}/${REG}`, '_blank');
};

  return (
    <button onClick={handlePrint} className="tu-clase-boton filter-section">
      PDF fichas finalizadas ({filteredRecuperos.length})
    </button>
  );
};

export default PdfGeneratorButton;