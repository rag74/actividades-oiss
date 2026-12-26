import React, { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';

const QrFicha = ({ urlFicha, QrSize }) => {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 767px)').matches
      : false
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(max-width: 767px)');
    const handleChange = (event) => setIsMobile(event.matches);

    setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  if (!urlFicha) return null;

  const urlCompleta =
    urlFicha.startsWith('http') || urlFicha.startsWith('https')
      ? urlFicha
      : `${window.location.origin}${urlFicha.startsWith('/') ? '' : '/'}${urlFicha}`;

  const numericSize = Number(QrSize);
  const baseSize =
    !QrSize || Number.isNaN(numericSize) || numericSize <= 0
      ? 42
      : numericSize;

  // En pantallas de hasta 767px siempre queda en 42
  const finalSize = isMobile ? 42 : baseSize;

  return (
    <div className="qr-ficha-container mt-15" title={urlCompleta}>
      <QRCodeSVG
        value={urlCompleta}
        size={finalSize}
        bgColor="#ffffff00"
        fgColor="#000000"
        level="L"
        includeMargin={false}
      />
    </div>
  );
};

export default QrFicha;