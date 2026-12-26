import { useState, useEffect, useRef } from 'react';
import './FichaLeerAbstract.css';

const FichaLeerAbstract = ({ recupero }) => {
  const [sintesisDisponible, setSintesisDisponible] = useState(false);
  const [estaLeyendo, setEstaLeyendo] = useState(false);
  const [progreso, setProgreso] = useState(0);
  const sintesisRef = useRef(null);
  const utteranceRef = useRef(null);
  const tiempoInicioRef = useRef(0);
  const intervaloRef = useRef(null);
  
  // Constante para controlar la velocidad de lectura
  const VELOCIDAD_LECTURA = 1.2;

  useEffect(() => {
    if ('speechSynthesis' in window) {
      setSintesisDisponible(true);
      sintesisRef.current = window.speechSynthesis;
      
      const cargarVoces = () => {
        const voces = sintesisRef.current.getVoices();
        const vozEspanol = voces.find(voz => 
          voz.lang.includes('es') || voz.lang.includes('ES')
        );
        if (vozEspanol) {
          utteranceRef.current = new SpeechSynthesisUtterance();
          utteranceRef.current.voice = vozEspanol;
          utteranceRef.current.lang = vozEspanol.lang || 'es-ES';
          utteranceRef.current.rate = VELOCIDAD_LECTURA;
        }
      };

      if (sintesisRef.current.getVoices().length > 0) {
        cargarVoces();
      } else {
        sintesisRef.current.onvoiceschanged = cargarVoces;
      }
    }

    return () => {
      if (sintesisRef.current) {
        sintesisRef.current.cancel();
        sintesisRef.current.onvoiceschanged = null;
      }
      limpiarIntervalo();
    };
  }, []);

  const iniciarProgreso = (duracionEstimada) => {
    tiempoInicioRef.current = Date.now();
    
    limpiarIntervalo();
    
    intervaloRef.current = setInterval(() => {
      const tiempoTranscurrido = Date.now() - tiempoInicioRef.current;
      const nuevoProgreso = Math.min(100, (tiempoTranscurrido / duracionEstimada) * 100);
      setProgreso(nuevoProgreso);
      
      if (nuevoProgreso >= 100) {
        limpiarIntervalo();
      }
    }, 100);
  };

  const limpiarIntervalo = () => {
    if (intervaloRef.current) {
      clearInterval(intervaloRef.current);
      intervaloRef.current = null;
    }
  };

  const toggleLectura = () => {
    if (!sintesisRef.current || !recupero?.abstract) return;
    
    if (estaLeyendo) {
      sintesisRef.current.cancel();
      setEstaLeyendo(false);
      setProgreso(0);
      limpiarIntervalo();
      return;
    }
    
    // Crear un nuevo utterance para cada reproducción
    const nuevoUtterance = new SpeechSynthesisUtterance();
    const textoLimpio = recupero.abstract.replace(/\*/g, '');
    nuevoUtterance.text = textoLimpio;
    nuevoUtterance.lang = 'es-ES';
    nuevoUtterance.rate = VELOCIDAD_LECTURA;
    
    // Configurar eventos
    nuevoUtterance.onstart = () => {
      // Estimar duración basada en longitud del texto y velocidad
      const palabras = recupero.abstract.split(/\s+/).length;
      const palabrasPorMinuto = 120 * VELOCIDAD_LECTURA;
      const duracionEstimadaMS = (palabras / palabrasPorMinuto) * 60 * 1000;
      
      setEstaLeyendo(true);
      setProgreso(0);
      iniciarProgreso(duracionEstimadaMS);
    };
    
    nuevoUtterance.onend = () => {
      setEstaLeyendo(false);
      setProgreso(0);
      limpiarIntervalo();
    };
    
    nuevoUtterance.onerror = () => {
      setEstaLeyendo(false);
      setProgreso(0);
      limpiarIntervalo();
    };
    
    // Seleccionar voz en español si está disponible
    const voces = sintesisRef.current.getVoices();
    if (voces.length > 0) {
      const vozEspañol = voces.find(voz => voz.lang.includes('es') || voz.lang.includes('ES'));
      if (vozEspañol) nuevoUtterance.voice = vozEspañol;
    }
    
    // Iniciar lectura
    sintesisRef.current.speak(nuevoUtterance);
    utteranceRef.current = nuevoUtterance;
  };

  const abstractValido = 
    recupero?.abstract && 
    typeof recupero.abstract === 'string' && 
    recupero.abstract.trim() !== '';

  if (!abstractValido || !sintesisDisponible) {
    return null;
  }

  return (
    <div 
      className={`buttonNew ml-0 ${estaLeyendo ? 'playing' : ''}`} 
      onClick={toggleLectura}
      style={{ position: 'relative', overflow: 'hidden' }}
    >
      {/* Barra de progreso */}
      {estaLeyendo && (
        <div 
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            height: '100%',
            width: `${progreso}%`,
            backgroundColor: 'rgba(122, 175, 255, 0.92)',
            transition: 'width 0.1s linear',
            zIndex: 0,
            borderRadius: '5px',
          }}
        />
      )}
      
      {/* Contenido del botón */}
      <div className='buttonAbstract'>
        <i className={`fa-solid ${estaLeyendo ? 'fa-stop' : 'fa-volume-high'} mr-5`}></i>
        {estaLeyendo ? 'detener' : 'abstract'}
      </div>
    </div>
  );
};

export default FichaLeerAbstract;


/*
import { useState, useEffect, useRef } from 'react';


const FichaLeerAbstract = ({ recupero }) => {
  const [sintesisDisponible, setSintesisDisponible] = useState(false);
  const [estaLeyendo, setEstaLeyendo] = useState(false);
  const sintesisRef = useRef(null);
  const utteranceRef = useRef(null);
  
  // Constante para controlar la velocidad de lectura
  const VELOCIDAD_LECTURA = 1.2; // 1.0 = velocidad normal, 0.5 = lento, 2.0 = rápido

  useEffect(() => {
    if ('speechSynthesis' in window) {
      setSintesisDisponible(true);
      sintesisRef.current = window.speechSynthesis;
      
      const cargarVoces = () => {
        const voces = sintesisRef.current.getVoices();
        const vozEspanol = voces.find(voz => 
          voz.lang.includes('es') || voz.lang.includes('ES')
        );
        if (vozEspanol) {
          utteranceRef.current = new SpeechSynthesisUtterance();
          utteranceRef.current.voice = vozEspanol;
          utteranceRef.current.lang = vozEspanol.lang || 'es-ES';
          
          // Aplicar velocidad de lectura
          utteranceRef.current.rate = VELOCIDAD_LECTURA;
        }
      };

      if (sintesisRef.current.getVoices().length > 0) {
        cargarVoces();
      } else {
        sintesisRef.current.onvoiceschanged = cargarVoces;
      }
    }

    return () => {
      if (sintesisRef.current) {
        sintesisRef.current.cancel();
        sintesisRef.current.onvoiceschanged = null;
      }
    };
  }, []);

  const toggleLectura = () => {
    if (!sintesisRef.current || !recupero?.abstract) return;
    
    if (estaLeyendo) {
      sintesisRef.current.cancel();
      setEstaLeyendo(false);
      return;
    }
    
    // Si no hay utterance configurado, crear uno nuevo
    if (!utteranceRef.current) {
      utteranceRef.current = new SpeechSynthesisUtterance();
      utteranceRef.current.lang = 'es-ES';
      
      // Aplicar velocidad de lectura
      utteranceRef.current.rate = VELOCIDAD_LECTURA;
    }
    
    utteranceRef.current.text = recupero.abstract;
    utteranceRef.current.onend = () => setEstaLeyendo(false);
    utteranceRef.current.onerror = () => setEstaLeyendo(false);
    
    sintesisRef.current.speak(utteranceRef.current);
    setEstaLeyendo(true);
  };

  const abstractValido = 
    recupero?.abstract && 
    typeof recupero.abstract === 'string' && 
    recupero.abstract.trim() !== '';

  if (!abstractValido || !sintesisDisponible) {
    return null;
  }

  return (
    <div 
      className={`buttonNew ml-0 ${estaLeyendo ? 'playing' : ''}`} 
      onClick={toggleLectura}
    >
      <i className={`fa-solid ${estaLeyendo ? 'fa-stop' : 'fa-volume-high'} mr-5`}></i>
      {estaLeyendo ? 'Detener' : 'Abstract'}
    </div>
  );
};

export default FichaLeerAbstract;
*/