import React, { useState, useRef, useEffect } from 'react';
import './Abstract.css';
import Updating from "../Updating/Updating";
import axios from 'axios';

const Abstract = ({textoAbstract}) => {
  console.log("Abstract Component Rendered");
  console.log(textoAbstract);
  const [isExpanded, setIsExpanded] = useState(false);
  const [abstract, setAbstract] = useState('');
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [isLimitExceeded, setIsLimitExceeded] = useState(false);
  const textareaRef = useRef(null);
  const [isLoading, setIsLoading] = useState(false);
  const [update, setUpdate] = useState(false);
  const [summary, setSummary] = useState('');

  useEffect(() => {
    if (textoAbstract) {
      setAbstract(textoAbstract || '');
      setWordCount(countWords(textoAbstract));
      setCharCount(textoAbstract.length);
      setIsLimitExceeded(countWords(textoAbstract) > 120);
    }
  }, []);

  const countWords = (text) => {
    text = text.trim();
    if (text === '') return 0;
    return text.split(/\s+/).filter(word => word.length > 0).length;
  };

  const handleChange = (e) => {
    const text = e.target.value;
    const words = countWords(text);
    const chars = text.length;

    setAbstract(text);
    setWordCount(words);
    setCharCount(chars);
    setIsLimitExceeded(words > 120);
  };

  const toggleExpansion = () => {
    setIsExpanded(!isExpanded);
  };

  useEffect(() => {
    if (isExpanded && textareaRef.current) {
      textareaRef.current.focus();
    }
  }, [isExpanded]);

  const handleKeyDown = (e) => {
    if (wordCount >= 120 &&
        e.key !== 'Backspace' &&
        e.key !== 'Delete' &&
        e.key !== 'ArrowLeft' &&
        e.key !== 'ArrowRight' &&
        e.key !== 'ArrowUp' &&
        e.key !== 'ArrowDown' &&
        !e.ctrlKey &&
        !e.metaKey) {
      e.preventDefault();
      setIsLimitExceeded(true);
      setTimeout(() => setIsLimitExceeded(false), 1000);
    }
  };

  // Resumir el abstract usando Netlify Function (sin token en el frontend)
  const handleSummarize = async () => {
    const longText = document.querySelector('div.ql-editor').textContent;
    console.log("Texto a resumir:", longText);

    if (!longText.trim()) {
      alert("Por favor ingresa texto para resumir");
      return;
    }

    setIsLoading(true);
    setUpdate(true);

    try {
      const response = await axios.post('/.netlify/functions/summarize', {
        model: "deepseek-chat",
        messages: [
          {
            role: "user",
            content: `Resume el siguiente texto en 100 palabras como máximo, manteniendo las ideas clave, no necesitas incluir la cantidad de palabras al inicio de tu respuesta:\n\n${longText}`
          }
        ],
        max_tokens: 230
      });

      setSummary(response.data.choices[0].message.content);
      console.log("Resumen recibido:", response.data.choices[0].message.content);
      setAbstract(response.data.choices[0].message.content);
    } catch (error) {
      console.error("Error al generar resumen:", error);
      setSummary("Error: No se pudo generar el resumen");
    } finally {
      setIsLoading(false);
      setUpdate(false);
      console.log("Resumen generado:", summary);
    }
  };

  return (
    <div className="abstract-container">
      <div
        className={`abstract-label ${isExpanded ? 'expanded' : ''}`}
        onClick={toggleExpansion}
      >
        <span className="label-text">Abstract (solo para cuadro de Directores)</span>
        <span className="symbol">+</span>
        {(abstract == null || abstract.trim() === '') && (
          <button
              onClick={handleSummarize}
              disabled={isLoading}
              style={{
                padding: '2px',
                marginLeft: '5px',
                background: 'rgb(69 149 252)',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer'
              }}
            >
              {isLoading ? 'Generando resumen...' : 'Resumir texto'}
         </button>
        )}
      </div>

      <div style={{ display: isExpanded ? "block" : "none" }}>
          <textarea
            ref={textareaRef}
            className="abstract-textarea"
            value={abstract}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder="Escribe aquí tu abstract..."
            id="abstract"
          />
          <div className="counter-container">
            <div className={`word-counter ${isLimitExceeded ? 'limit-exceeded' : ''}`}>
              {wordCount}/120 palabras
            </div>
            <div className="character-counter">
              {charCount} caracteres
            </div>
          </div>
      </div>
      {update && <Updating/>}
    </div>
  );
};

export default Abstract;