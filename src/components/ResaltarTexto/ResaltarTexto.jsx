import React, { useMemo } from 'react';

function ResaltarTexto({ texto, busqueda }) {
  const contenidoResaltado = useMemo(() => {
    if (!texto || typeof texto !== 'string') return texto;

    const rawQuery = (busqueda || '').trim();
    if (!rawQuery) return texto;

    const primeraLetra = rawQuery.charAt(0);
    const empiezaConComilla = primeraLetra === '"' || primeraLetra === "'";

    // Si abrió comillas y aún no las cerró, devuelve el texto normal sin resaltar
    if (empiezaConComilla && (rawQuery.length === 1 || !rawQuery.endsWith(primeraLetra))) {
      return texto;
    }

    const esExacta = empiezaConComilla && rawQuery.length >= 2 && rawQuery.endsWith(primeraLetra);

    // Limpia comillas y tildes para armar el patrón de búsqueda
    const termino = (esExacta ? rawQuery.slice(1, -1).trim() : rawQuery)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

    if (!termino) return texto;

    // Permite que vocales sin tilde coincidan con vocales con tilde en el texto original
    const mapaTildes = {
      a: '[aáàäâ]',
      e: '[eéèëê]',
      i: '[iíìïî]',
      o: '[oóòöô]',
      u: '[uúùüû]',
      n: '[nñ]',
    };

    const patron = termino
      .replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
      .split('')
      .map((c) => mapaTildes[c.toLowerCase()] || c)
      .join('');

    const regex = esExacta
      ? new RegExp(`(^|[^a-zA-Z0-9ñÑáéíóúÁÉÍÓÚ])(${patron})(?=$|[^a-zA-Z0-9ñÑáéíóúÁÉÍÓÚ])`, 'gi')
      : new RegExp(`(${patron})`, 'gi');

    const partes = [];
    let ultimoIndice = 0;
    let match;

    while ((match = regex.exec(texto)) !== null) {
      if (match[0].length === 0) {
        regex.lastIndex++;
        continue;
      }

      const prefijo = esExacta ? match[1] || '' : '';
      const coincidencia = esExacta ? match[2] : match[1];

      if (!coincidencia) continue;

      const inicioCoincidencia = match.index + prefijo.length;

      // Texto previo sin resaltar
      if (inicioCoincidencia > ultimoIndice) {
        partes.push(texto.slice(ultimoIndice, inicioCoincidencia));
      }

      // Solo la coincidencia resaltada
      partes.push(
        <mark
          key={inicioCoincidencia}
          style={{
            backgroundColor: '#fef08a',
            color: 'inherit',
            padding: '0 2px',
            borderRadius: '2px',
          }}
        >
          {coincidencia}
        </mark>
      );

      ultimoIndice = inicioCoincidencia + coincidencia.length;
    }

    // Texto restante sin resaltar
    if (ultimoIndice < texto.length) {
      partes.push(texto.slice(ultimoIndice));
    }

    return partes.length > 0 ? partes : texto;
  }, [texto, busqueda]);

  return <>{contenidoResaltado}</>;
}

export default ResaltarTexto;