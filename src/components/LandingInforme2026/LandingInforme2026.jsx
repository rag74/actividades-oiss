import { useEffect } from 'react';

export default function LandingInforme2026() {
  useEffect(() => {
    const tituloAnterior = document.title;
    document.title = 'Informe de Gestión 2026 | Centro Regional Cono Sur - OISS';

    return () => {
      document.title = tituloAnterior;
    };
  }, []);

  return (
    <iframe
      src="/Informe2026-VF.html"
      title="Informe Ejecutivo y Tablero de Control 2026 - OISS Cono Sur"
      style={{
        width: '100%',
        height: '100vh',
        border: 'none',
        display: 'block',
      }}
    />
  );
}