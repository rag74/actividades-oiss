import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import './SelloVerificacionQR.css';

const EMISORES_POR_REG = {
  CRCS: 'el Centro Regional Cono Sur de la O.I.S.S.',
  SG: 'la Secretaría General de la O.I.S.S.',
  CRCAC: 'Centro Regional Centro America y Caribe de la O.I.S.S.',
  CRCZA: 'Centro Regional Colombia y Zona Andina de la O.I.S.S.',
  DBOL: 'Delegación Regional de la O.I.S.S. en Bolivia',
  DCHI: 'Delegación Nacional de la O.I.S.S. en Chile',
  DBRA: 'Delegación Nacional de la O.I.S.S. en Brasil',
  DPAR: 'Delegación Nacional de la O.I.S.S. en Paraguay',
  CPTAR: 'el CIAPAT de la OISS',
};

const SelloVerificacionQR = ({ urlFicha, REG }) => {
  // Si por algún motivo la URL aún no está lista, no renderiza nada
  if (!urlFicha) return null;

  // Asegura que sea una URL absoluta (con dominio) para que al escanearlo abra la web
  const urlActual = urlFicha.startsWith('http')
    ? urlFicha
    : `${window.location.origin}${urlFicha.startsWith('/') ? '' : '/'}${urlFicha}`;

  const claveReg = typeof REG === 'string' ? REG.trim().toUpperCase() : '';
  const textoEmisor = EMISORES_POR_REG[claveReg] || 'la Organización Iberoamericana de Seguridad Social (O.I.S.S.)';

  return (
    <div className="qr-contenedor">
      <div className="qr-wrapper">
        <QRCodeSVG
          value={urlActual}
          size={36}
          bgColor="#ffffff"
          fgColor="#000000"
          level="L"
          includeMargin={false}
        />
      </div>
      <div className="qr-texto">
        Contenido certificado por {textoEmisor}
      </div>
    </div>
  );
};

export default SelloVerificacionQR;