import React from 'react';

/**
 * Componente: PortadaOISS
 * Descripción: Portada abstracta a pantalla completa con la identidad visual
 * institucional de la OISS (Centro Regional Cono Sur).
 * 100% autocontenido con CSS puro (no requiere Tailwind CSS).
 */
export default function PortadaOISS() {
  return (
    <div className="oiss-root">
      <style>{`
        /* Contenedor principal fullscreen (reemplaza fixed inset-0 w-full h-full overflow-hidden flex items-center justify-center bg-[#002b4f] select-none) */
        .oiss-root {
          position: fixed;
          inset: 0;
          width: 100%;
          height: 100%;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
          background-color: #002b4f;
          user-select: none;
          -webkit-user-select: none;
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        .oiss-root *,
        .oiss-root *::before,
        .oiss-root *::after {
          box-sizing: border-box;
        }

        /* Capa 1: Fondo degradado dinámico con desplazamiento suave */
        .oiss-abstract-bg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          background:
            radial-gradient(circle at 18% 22%, rgba(0, 102, 179, 0.92) 0%, transparent 48%),
            radial-gradient(circle at 82% 78%, rgba(33, 140, 68, 0.88) 0%, transparent 50%),
            radial-gradient(circle at 75% 18%, rgba(13, 148, 136, 0.72) 0%, transparent 42%),
            radial-gradient(circle at 25% 85%, rgba(0, 74, 130, 0.95) 0%, transparent 52%),
            linear-gradient(135deg, #001f3a 0%, #003a68 50%, #0b4f3a 100%);
          background-size: 130% 130%;
          animation: oissBgShift 18s ease-in-out infinite alternate;
        }

        @keyframes oissBgShift {
          0% { background-position: 0% 0%; }
          100% { background-position: 100% 100%; }
        }

        /* Capa 2: Contenedor e integración de esferas orgánicas difuminadas */
        .oiss-orbs-layer {
          position: absolute;
          inset: 0;
          overflow: hidden;
          pointer-events: none;
        }

        .oiss-orb {
          position: absolute;
          border-radius: 9999px;
          filter: blur(70px);
          opacity: 0.45;
          mix-blend-mode: screen;
          animation: oissFloatOrb 16s ease-in-out infinite;
          will-change: transform;
        }

        .oiss-orb-1 {
          width: 48vw;
          height: 48vw;
          top: -12vw;
          left: -10vw;
          background: #0080df;
          animation-duration: 20s;
        }

        .oiss-orb-2 {
          width: 44vw;
          height: 44vw;
          bottom: -14vw;
          right: -8vw;
          background: #2ab357;
          animation-duration: 22s;
          animation-delay: -5s;
        }

        .oiss-orb-3 {
          width: 34vw;
          height: 34vw;
          top: 30vh;
          right: 12vw;
          background: #0d9488;
          opacity: 0.35;
          animation-duration: 18s;
          animation-delay: -8s;
        }

        @keyframes oissFloatOrb {
          0%, 100% { transform: translate(0, 0) scale(1); }
          33% { transform: translate(4vw, 3vh) scale(1.08); }
          66% { transform: translate(-3vw, 5vh) scale(0.94); }
        }

        /* Capa 3: Malla y anillos orbitales vectoriales */
        .oiss-mesh-svg {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
          opacity: 0.4;
        }

        .oiss-spin-slow {
          transform-box: fill-box;
          transform-origin: center;
          animation: oissSpinSlow 60s linear infinite;
        }

        .oiss-spin-reverse {
          transform-box: fill-box;
          transform-origin: center;
          animation: oissSpinSlow 80s linear infinite reverse;
        }

        @keyframes oissSpinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        /* Capa 3.5: Ondas inferiores independientes con mayor contraste y movimiento */
        .oiss-waves-svg {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          height: 38vh;
          pointer-events: none;
        }

        .oiss-wave-1,
        .oiss-wave-2,
        .oiss-wave-3 {
          transform-box: fill-box;
          transform-origin: center bottom;
          will-change: transform;
        }

        .oiss-wave-1 {
          animation: oissWaveShift1 9s ease-in-out infinite alternate;
        }

        .oiss-wave-2 {
          animation: oissWaveShift2 12s ease-in-out infinite alternate;
        }

        .oiss-wave-3 {
          animation: oissWaveShift3 7s ease-in-out infinite alternate;
        }

        @keyframes oissWaveShift1 {
          0% { transform: translateX(-8%) scaleY(0.92); }
          100% { transform: translateX(8%) scaleY(1.12); }
        }

        @keyframes oissWaveShift2 {
          0% { transform: translateX(6%) scaleY(1.08); }
          100% { transform: translateX(-6%) scaleY(0.9); }
        }

        @keyframes oissWaveShift3 {
          0% { transform: translateX(-5%) translateY(0px); }
          100% { transform: translateX(5%) translateY(-18px); }
        }

        /* Capa 4: Contenedor centrado para insertar una imagen propia */
        .oiss-content {
          position: relative;
          z-index: 10;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
        }

        /* Flotación y tamaño responsivo del logotipo central */
        .oiss-logo-float {
          width: 16rem;
          height: auto;
          object-fit: contain;
          animation: oissLogoFloat 7s ease-in-out infinite;
          will-change: transform;
        }

        @media (min-width: 640px) {
          .oiss-logo-float { width: 20rem; }
        }

        @media (min-width: 768px) {
          .oiss-logo-float { width: 400px; }
        }

        @media (min-width: 1024px) {
          .oiss-logo-float { width: 460px; }
        }

        @keyframes oissLogoFloat {
          0%, 100% { transform: translateY(0px) scale(1); }
          50% { transform: translateY(-8px) scale(1.015); }
        }
      `}</style>

      {/* Capa 1: Fondo degradado dinámico */}
      <div className="oiss-abstract-bg" aria-hidden="true" />

      {/* Capa 2: Esferas orgánicas difuminadas */}
      <div className="oiss-orbs-layer" aria-hidden="true">
        <div className="oiss-orb oiss-orb-1" />
        <div className="oiss-orb oiss-orb-2" />
        <div className="oiss-orb oiss-orb-3" />
      </div>

      {/* Capa 3: Malla y geometría abstracta vectorial */}
      <svg
        className="oiss-mesh-svg"
        viewBox="0 0 1920 1080"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="oissLineGradBlue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.7" />
            <stop offset="50%" stopColor="#0066B3" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#218C44" stopOpacity="0.65" />
          </linearGradient>
          <pattern id="oissDotGrid" x="0" y="0" width="44" height="44" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.4" fill="#ffffff" fillOpacity="0.18" />
          </pattern>
        </defs>

        <rect width="1920" height="1080" fill="url(#oissDotGrid)" />

        <g className="oiss-spin-slow" opacity="0.55">
          <circle cx="960" cy="540" r="340" stroke="url(#oissLineGradBlue)" strokeWidth="1.5" strokeDasharray="14 18" />
          <ellipse cx="960" cy="540" rx="520" ry="260" stroke="#7dd3fc" strokeWidth="1" strokeOpacity="0.4" transform="rotate(-18 960 540)" />
        </g>

        <g className="oiss-spin-reverse" opacity="0.45">
          <circle cx="960" cy="540" r="460" stroke="#6ee7b7" strokeWidth="1.2" strokeDasharray="6 24" />
          <ellipse cx="960" cy="540" rx="640" ry="300" stroke="#99f6e4" strokeWidth="1" strokeOpacity="0.35" transform="rotate(24 960 540)" />
        </g>
      </svg>

      {/* Capa 3.5: Ondas inferiores independientes con mayor contraste y movimiento */}
      <svg
        className="oiss-waves-svg"
        viewBox="0 0 1920 400"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="oissWaveGrad1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0066B3" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#0D9488" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#218C44" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id="oissWaveGrad2" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
            <stop offset="50%" stopColor="#2ab357" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#0066B3" stopOpacity="0.32" />
          </linearGradient>
        </defs>

        <path
          className="oiss-wave-1"
          d="M-260 190 C220 80 620 290 1080 170 C1500 60 1780 250 2220 140 L2220 440 L-260 440 Z"
          fill="url(#oissWaveGrad1)"
        />
        <path
          className="oiss-wave-2"
          d="M-260 245 C320 330 740 120 1200 260 C1580 370 1840 180 2220 230 L2220 440 L-260 440 Z"
          fill="url(#oissWaveGrad2)"
        />
        <path
          className="oiss-wave-3"
          d="M-260 300 C280 220 680 360 1140 275 C1540 205 1820 330 2220 285 L2220 440 L-260 440 Z"
          fill="#001d35"
          fillOpacity="0.42"
        />
      </svg>

      {/* Capa 4: Contenedor centrado listo para insertar una imagen propia */}
      <main className="oiss-content">
        {/*
          Para insertar tu imagen propia, descomenta la etiqueta <img> y reemplaza el src:

          <img
            src="/LogoOISSblanco.png"
            alt="Logo OISS"
            className="oiss-logo-float"
          />
        */}
         <img
            src="/LogoOISSblanco.png"
            alt="Logo OISS"
            className="oiss-logo-float"
          />
      </main>
    </div>
  );
}