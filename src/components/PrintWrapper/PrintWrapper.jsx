import React, { useEffect } from 'react';

const PrintWrapper = ({ children, orientation = 'auto', margin = '0.8cm' }) => {
  useEffect(() => {
    // 1. Creamos el elemento de estilo
    const styleElement = document.createElement("style");
    styleElement.id = "dynamic-print-settings";
    
    // 2. Definimos la regla @page (sin selectores previos para que funcione)
    styleElement.innerHTML = `
      @media print {
        @page { 
          size: ${orientation}; 
          margin: ${margin}; 
        }
      }
    `;

    // 3. Lo inyectamos en el head
    document.head.appendChild(styleElement);

    // 4. Cleanup: Al desmontar el componente, eliminamos la regla
    return () => {
      const el = document.getElementById("dynamic-print-settings");
      if (el) el.remove();
    };
  }, [orientation, margin]); // Se actualiza si cambian las props

  return <>{children}</>;
};

export default PrintWrapper;