import React, { useState } from "react";
import "./BannerOrientacion.css";

function BannerOrientacion({
  mensaje = "Girá el teléfono en horizontal para ver la ficha completa con mayor comodidad.",
}) {
  const [cerrado, setCerrado] = useState(false);

  if (cerrado) return null;

  return (
    <div
      className="banner-orientacion"
      role="status"
      aria-live="polite"
      onClick={() => setCerrado(true)}
      title="Tocá para cerrar"
    >
      <span className="banner-orientacion__icono" aria-hidden="true">
        ↻📱
      </span>
      <p className="banner-orientacion__texto">{mensaje}</p>
      <button
        type="button"
        className="banner-orientacion__cerrar"
        aria-label="Cerrar aviso de orientación"
      >
        ×
      </button>
    </div>
  );
}

export default BannerOrientacion;