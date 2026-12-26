import React, { useState, useRef } from 'react';
import db from '../../firebase';
import { collection, query, where, getDocs } from 'firebase/firestore';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';
import './DescargaAnexosButtonSimple.css';

function DescargaAnexosButtonSimple({ fichas = [] }) {
  const [descargando, setDescargando] = useState(false);
  const [progreso, setProgreso] = useState(0);
  const [estado, setEstado] = useState('');
  const [totalArchivos, setTotalArchivos] = useState(0);
  const [archivosProcesados, setArchivosProcesados] = useState(0);
  const [modoDescarga, setModoDescarga] = useState('');
  
  // Ref para controlar si la descarga fue cancelada
  const descargaCancelada = useRef(false);

  // Configuración del backend - REEMPLAZA CON TU URL DE RENDER
  const getBackendConfig = () => {
    const hostname = window.location.hostname;
    
    if (hostname === 'localhost') {
      return {
        url: 'http://localhost:5000',
        mode: '🖥️ Desarrollo Local',
        useFunctions: false,
        healthEndpoint: '/api/health',
        downloadEndpoint: '/api/download'
      };
    }
    
    // PRODUCCIÓN - REEMPLAZA 'tu-backend-descargas.onrender.com' CON TU URL REAL
    return {
      url: 'https://oiss-backend.onrender.com', // ← ¡CAMBIA ESTA URL!
      mode: '🌐 Producción (Render)',
      useFunctions: false,
      healthEndpoint: '/api/health',
      downloadEndpoint: '/api/download'
    };
  };

  const backendConfig = getBackendConfig();
  const BACKEND_URL = backendConfig.url;

  // Función para cancelar la descarga
  const cancelarDescarga = () => {
    if (descargando) {
      descargaCancelada.current = true;
      setEstado('⏹️ Cancelando descarga...');
      console.log('⏹️ Descarga cancelada por el usuario');
    }
  };

  // Verificar conexión con backend
  const verificarBackend = async () => {
    try {
      setEstado('🔍 Conectando con servidor de descargas...');
      const healthUrl = `${BACKEND_URL}${backendConfig.healthEndpoint}`;
      console.log('🔌 Probando conexión con:', healthUrl);
      
      const response = await fetch(healthUrl, {
        method: 'GET',
        headers: { 
          'Accept': 'application/json',
          'Cache-Control': 'no-cache'
        },
        mode: 'cors',
        credentials: 'omit'
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ Respuesta no OK:', response.status, errorText);
        throw new Error(`Error ${response.status}: ${errorText.substring(0, 100)}`);
      }
      
      const data = await response.json();
      console.log('✅ Backend conectado:', data);
      setEstado('✅ Servidor de descargas listo');
      setModoDescarga(backendConfig.mode);
      return { conectado: true, data };
      
    } catch (error) {
      console.error('❌ Error conectando al backend:', error);
      setEstado(`⚠️ Error de conexión: ${error.message}`);
      setModoDescarga('❌ Sin servidor');
      
      console.log('🔧 Detalles del error:', {
        url: BACKEND_URL,
        mode: backendConfig.mode,
        error: error.message
      });
      
      return { conectado: false, error: error.message };
    }
  };

  // Limpiar nombres para archivos
  const limpiarNombre = (texto) => {
    if (!texto) return '';
    
    let nombreLimpio = texto
      .replace(/[^a-z0-9áéíóúñüÁÉÍÓÚÑÜ\s._-]/gi, '_')
      .replace(/\s+/g, '_');
    
    nombreLimpio = nombreLimpio.replace(/_+/g, '_');
    nombreLimpio = nombreLimpio.replace(/^_+|_+$/g, '');
    
    return nombreLimpio.substring(0, 100);
  };

  const limpiarCodContable = (codigo) => {
    if (!codigo) return 'SIN_CODIGO';
    
    let codigoLimpio = codigo.replace(/\.$/, '').trim();
    codigoLimpio = codigoLimpio.replace(/\s+/g, '');
    
    return codigoLimpio;
  };

  const crearNombreCarpeta = (ficha) => {
    const codigoLimpio = limpiarCodContable(ficha.CodContable);
    return `ANEXOS_${codigoLimpio}`;
  };

  const obtenerNombreArchivo = (nombreOriginal) => {
    if (!nombreOriginal) return 'anexo.pdf';
    
    const ultimoPunto = nombreOriginal.lastIndexOf('.');
    
    if (ultimoPunto === -1 || ultimoPunto === nombreOriginal.length - 1) {
      const nombreBase = ultimoPunto === -1 ? nombreOriginal : nombreOriginal.substring(0, ultimoPunto);
      const nombreLimpio = limpiarNombre(nombreBase);
      return nombreLimpio + '.pdf';
    }
    
    const nombreBase = nombreOriginal.substring(0, ultimoPunto);
    const extension = nombreOriginal.substring(ultimoPunto + 1).toLowerCase();
    const nombreLimpio = limpiarNombre(nombreBase);
    
    const extensionesValidas = ['pdf', 'jpg', 'jpeg', 'png', 'doc', 'docx', 'xls', 'xlsx', 'txt', 'zip', 'rar'];
    const extFinal = extensionesValidas.includes(extension) ? extension : 'bin';
    
    return `${nombreLimpio}.${extFinal}`;
  };

  // Función para descargar usando el backend
  const descargarConBackend = async (url, filename) => {
    try {
      console.log(`📤 Enviando al backend: ${filename}`);
      console.log(`   URL original: ${url.substring(0, 100)}...`);
      
      const endpoint = `${BACKEND_URL}${backendConfig.downloadEndpoint}?url=${encodeURIComponent(url)}&filename=${encodeURIComponent(filename)}`;
      console.log(`   Endpoint: ${endpoint.substring(0, 120)}...`);
      
      const response = await fetch(endpoint, {
        method: 'GET',
        mode: 'cors',
        credentials: 'omit',
        headers: {
          'Accept': '*/*',
          'Cache-Control': 'no-cache'
        }
      });
      
      if (!response.ok) {
        let errorMessage = `Error ${response.status}`;
        let errorDetails = '';
        
        try {
          const errorData = await response.json();
          errorMessage = errorData.error || errorMessage;
          errorDetails = errorData.message || errorData.details || '';
        } catch (jsonError) {
          try {
            const errorText = await response.text();
            errorDetails = errorText.substring(0, 200);
          } catch (textError) {
            errorDetails = 'No se pudo leer el error del servidor';
          }
        }
        
        throw new Error(`${errorMessage}${errorDetails ? `: ${errorDetails}` : ''}`);
      }
      
      const contentType = response.headers.get('content-type');
      const contentLength = response.headers.get('content-length');
      
      console.log(`   Content-Type: ${contentType}`);
      console.log(`   Content-Length: ${contentLength} bytes`);
      
      const blob = await response.blob();
      
      if (blob.size === 0) {
        throw new Error('Archivo vacío recibido del servidor');
      }
      
      if (blob.type.includes('text/html') || blob.type.includes('application/json')) {
        const text = await blob.text();
        if (text.length < 5000) {
          if (text.includes('<html') || 
              text.includes('Google') || 
              text.includes('error') || 
              text.includes('Error') ||
              text.includes('Access denied') ||
              text.includes('signin')) {
            console.log('   ⚠️  Posible página de error detectada:', text.substring(0, 200));
            throw new Error('El servidor devolvió una página de error en lugar del archivo');
          }
        }
      }
      
      console.log(`✅ Descargado: ${filename} (${Math.round(blob.size / 1024)} KB, ${blob.type})`);
      return blob;
      
    } catch (error) {
      console.error(`❌ Error descargando ${filename}:`, error.message);
      console.log('   URL completa:', url);
      throw error;
    }
  };

  // Función de fallback para descarga directa
  const descargaDirectaDeEmergencia = async (url, filename) => {
    console.log('   ⚠️  Usando descarga directa (modo emergencia)');
    
    try {
      const response = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
          'Accept': '*/*'
        },
        mode: 'cors',
        credentials: 'omit'
      });
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      
      const blob = await response.blob();
      
      if (blob.size === 0) {
        throw new Error('Archivo vacío en descarga directa');
      }
      
      return blob;
      
    } catch (error) {
      console.error('   ❌ Falló también la descarga directa:', error.message);
      throw new Error(`Descarga directa falló: ${error.message}`);
    }
  };

  // Función para determinar clase de estado
  const getEstadoClass = () => {
    if (estado.includes('✅')) return 'DA-status DA-status-success';
    if (estado.includes('❌')) return 'DA-status DA-status-error';
    if (estado.includes('⚠️')) return 'DA-status DA-status-warning';
    if (estado.includes('🔍')) return 'DA-status DA-status-info';
    if (estado.includes('📦')) return 'DA-status DA-status-info';
    if (estado.includes('⏳')) return 'DA-status DA-status-processing';
    if (estado.includes('🗜️')) return 'DA-status DA-status-processing';
    if (estado.includes('⬇️')) return 'DA-status DA-status-downloading';
    return 'DA-status DA-status-processing';
  };

  // Función para determinar clase de barra de progreso
  const getProgressBarClass = () => {
    if (progreso === 100) return 'DA-progress-bar DA-progress-bar-100';
    if (progreso > 75) return 'DA-progress-bar DA-progress-bar-75';
    if (progreso > 50) return 'DA-progress-bar DA-progress-bar-50';
    if (progreso > 25) return 'DA-progress-bar DA-progress-bar-25';
    return 'DA-progress-bar DA-progress-bar-0';
  };

  // Función principal de descarga
  const handleDescargar = async () => {
    if (fichas.length === 0) {
      alert('Por favor, selecciona al menos una ficha');
      return;
    }

    descargaCancelada.current = false;
    setDescargando(true);
    setProgreso(0);
    setEstado('Preparando descarga...');
    setTotalArchivos(0);
    setArchivosProcesados(0);
    setModoDescarga('');

    const { conectado } = await verificarBackend();
    
    if (descargaCancelada.current) {
      setDescargando(false);
      setEstado('❌ Descarga cancelada');
      setTimeout(() => setEstado(''), 2000);
      return;
    }
    
    let usarBackend = conectado;
    
    if (!conectado) {
      const confirmacion = window.confirm(
        `⚠️ SERVIDOR DE DESCARGAS NO DISPONIBLE\n\n` +
        `URL: ${BACKEND_URL}\n` +
        `Modo: ${backendConfig.mode}\n\n` +
        `¿Deseas intentar la descarga de emergencia?\n` +
        `(Modo directo - puede fallar por restricciones de CORS)\n\n` +
        `[Sí] = Intentar descarga directa\n` +
        `[No] = Cancelar y revisar configuración`
      );
      
      if (descargaCancelada.current) {
        setDescargando(false);
        setEstado('❌ Descarga cancelada');
        setTimeout(() => setEstado(''), 2000);
        return;
      }
      
      if (!confirmacion) {
        setDescargando(false);
        setEstado('Descarga cancelada');
        
        setTimeout(() => {
          alert(
            `🛠️ CONFIGURACIÓN DEL BACKEND\n\n` +
            `1. Verifica que tu backend en Render esté ejecutándose\n` +
            `2. URL actual: ${BACKEND_URL}\n` +
            `3. Accede a: ${BACKEND_URL}/api/health\n` +
            `4. Revisa la consola (F12) para más detalles\n\n` +
            `💡 Si el backend es nuevo, puede tardar 1-2 minutos en activarse`
          );
        }, 500);
        
        return;
      }
      
      usarBackend = false;
      setModoDescarga('⚠️ Modo Emergencia (directo)');
      setEstado('⚠️ Usando modo de emergencia - puede fallar');
    } else {
      setModoDescarga(backendConfig.mode);
    }

    if (descargaCancelada.current) {
      setDescargando(false);
      setEstado('❌ Descarga cancelada');
      setTimeout(() => setEstado(''), 2000);
      return;
    }

    try {
      const zip = new JSZip();
      
      let todosLosAnexos = [];
      let fichasConAnexos = [];
      let totalAnexos = 0;
      let exitos = 0;
      let fallos = 0;
      let archivosConProblemas = [];

      setEstado('🔍 Buscando anexos en la base de datos...');
      console.log('🔍 Recopilando anexos de', fichas.length, 'fichas...');
      
      for (let i = 0; i < fichas.length; i++) {
        if (descargaCancelada.current) {
          console.log('⏹️ Cancelación solicitada durante recopilación de anexos');
          throw new Error('DESCARGA_CANCELADA');
        }
        
        const ficha = fichas[i];
        const codigoContable = limpiarCodContable(ficha.CodContable);
        const nombreCarpeta = `ANEXOS_${codigoContable}`;
        
        console.log(`📁 Ficha ${i + 1}/${fichas.length}: ${ficha.id} (${codigoContable})`);
        
        const anexosRef = collection(db, 'anexos');
        const q = query(anexosRef, where('idFicha', '==', ficha.id));
        const snapshot = await getDocs(q);
        
        const anexosFicha = [];
        snapshot.forEach((doc) => {
          const anexo = doc.data();
          console.log(`   📄 Anexo encontrado: ${anexo.name || 'Sin nombre'} (${doc.id})`);
          
          anexosFicha.push({
            ...anexo,
            id: doc.id,
            fichaId: ficha.id,
            fichaCodigo: codigoContable,
            fichaNombre: ficha.Nombre || ficha.name || '',
            nombreCarpeta: nombreCarpeta,
            nombreArchivo: obtenerNombreArchivo(anexo.name),
            nombreOriginal: anexo.name || 'Sin nombre',
            timestamp: anexo.createdAt || anexo.timestamp || new Date().toISOString()
          });
        });
        
        if (anexosFicha.length > 0) {
          todosLosAnexos.push(...anexosFicha);
          fichasConAnexos.push({
            ficha: ficha,
            codigoContable: codigoContable,
            nombreCarpeta: nombreCarpeta,
            cantidadAnexos: anexosFicha.length
          });
          console.log(`   ✅ ${anexosFicha.length} anexo(s) encontrado(s)`);
        } else {
          console.log(`   ⚠️  Sin anexos para esta ficha - NO se creará carpeta`);
        }
      }

      totalAnexos = todosLosAnexos.length;
      setTotalArchivos(totalAnexos);

      if (descargaCancelada.current) {
        console.log('⏹️ Cancelación solicitada después de recopilar anexos');
        throw new Error('DESCARGA_CANCELADA');
      }

      if (totalAnexos === 0) {
        alert(
          'No se encontraron anexos para las fichas seleccionadas.\n\n' +
          `Se revisaron ${fichas.length} ficha(s) y ninguna tenía anexos.\n` +
          'No se generará archivo ZIP.'
        );
        
        setDescargando(false);
        setEstado('❌ No hay anexos para descargar');
        return;
      }

      const resumenContent = `RESUMEN DE DESCARGA - ${new Date().toLocaleDateString('es-ES')}\n` +
                            `============================================\n\n` +
                            `FICHAS CON ANEXOS ENCONTRADOS: ${fichasConAnexos.length}/${fichas.length}\n` +
                            `TOTAL DE ARCHIVOS A DESCARGAR: ${totalAnexos}\n` +
                            `FECHA: ${new Date().toLocaleString('es-ES')}\n\n` +
                            `LISTA DE CARPETAS GENERADAS:\n` +
                            `${fichasConAnexos.map((f, idx) => 
                              `${idx + 1}. ${f.nombreCarpeta} (${f.cantidadAnexos} archivo${f.cantidadAnexos !== 1 ? 's' : ''})`)
                              .join('\n')}\n\n` +
                            `FICHAS SIN ANEXOS (NO INCLUIDAS):\n` +
                            `${fichas.filter(f => 
                              !fichasConAnexos.some(fca => fca.ficha.id === f.id))
                              .map((f, idx) => 
                                `${idx + 1}. ${limpiarCodContable(f.CodContable)} - ${f.Nombre || f.name || 'Sin nombre'}`)
                              .join('\n') || 'Todas las fichas seleccionadas tienen anexos.'}\n\n` +
                            `⚙️  CONFIGURACIÓN:\n` +
                            `   Backend: ${usarBackend ? BACKEND_URL : 'Modo emergencia'}\n` +
                            `   Generado por: Sistema OISS\n`;
      
      const resumenBlob = new Blob([resumenContent], { type: 'text/plain' });
      zip.file(`📋_RESUMEN_DESCARGA.txt`, resumenBlob);

      console.log(`📊 Total de anexos a descargar: ${totalAnexos}`);
      console.log(`📁 Carpetas que se crearán: ${fichasConAnexos.length}`);
      setEstado(`📦 Encontrados ${totalAnexos} archivos en ${fichasConAnexos.length} carpeta(s). Iniciando descarga...`);

      for (let i = 0; i < todosLosAnexos.length; i++) {
        if (descargaCancelada.current) {
          console.log('⏹️ Cancelación solicitada durante procesamiento de archivos');
          throw new Error('DESCARGA_CANCELADA');
        }
        
        const anexo = todosLosAnexos[i];
        const numeroArchivo = i + 1;
        
        setEstado(`⏳ Procesando ${numeroArchivo}/${totalAnexos}: ${anexo.nombreArchivo}`);
        console.log(`\n📥 [${numeroArchivo}/${totalAnexos}] ${anexo.nombreArchivo}`);
        console.log(`   Carpeta: ${anexo.nombreCarpeta}`);
        console.log(`   Original: ${anexo.nombreOriginal}`);
        
        try {
          let blob;
          
          if (usarBackend) {
            blob = await descargarConBackend(anexo.url, anexo.nombreArchivo);
          } else {
            blob = await descargaDirectaDeEmergencia(anexo.url, anexo.nombreArchivo);
          }
          
          if (descargaCancelada.current) {
            console.log('⏹️ Cancelación solicitada después de descargar archivo');
            throw new Error('DESCARGA_CANCELADA');
          }
          
          if (!zip.files[anexo.nombreCarpeta]) {
            zip.folder(anexo.nombreCarpeta);
          }
          
          zip.folder(anexo.nombreCarpeta).file(anexo.nombreArchivo, blob);
          
          exitos++;
          console.log(`   ✅ Añadido al ZIP (éxito ${exitos})`);
          
        } catch (error) {
          if (error.message === 'DESCARGA_CANCELADA') {
            throw error;
          }
          
          fallos++;
          archivosConProblemas.push({
            nombre: anexo.nombreArchivo,
            original: anexo.nombreOriginal,
            carpeta: anexo.nombreCarpeta,
            error: error.message,
            url: anexo.url,
            fichaCodigo: anexo.fichaCodigo
          });
          
          console.log(`   ❌ Error (fallo ${fallos}): ${error.message}`);
          
          if (descargaCancelada.current) {
            console.log('⏹️ Cancelación solicitada durante creación de archivo de error');
            throw new Error('DESCARGA_CANCELADA');
          }
          
          const errorContent = `INFORME DE ERROR EN DESCARGA\n` +
                              `================================\n\n` +
                              `📁 INFORMACIÓN DEL ARCHIVO:\n` +
                              `   Nombre original: ${anexo.nombreOriginal}\n` +
                              `   Guardado como: ${anexo.nombreArchivo}\n` +
                              `   ID del anexo: ${anexo.id}\n` +
                              `   Ficha ID: ${anexo.fichaId}\n` +
                              `   Código: ${anexo.fichaCodigo}\n` +
                              `   Carpeta: ${anexo.nombreCarpeta}\n\n` +
                              `🔗 ENLACE ORIGINAL:\n` +
                              `   ${anexo.url}\n\n` +
                              `❌ ERROR ENCONTRADO:\n` +
                              `   ${error.message}\n\n` +
                              `🕐 FECHA Y HORA DEL ERROR:\n` +
                              `   ${new Date().toLocaleString('es-ES')}\n`;
          
          const errorBlob = new Blob([errorContent], { type: 'text/plain' });
          
          if (!zip.files[anexo.nombreCarpeta]) {
            zip.folder(anexo.nombreCarpeta);
          }
          zip.folder(anexo.nombreCarpeta).file(`❌_ERROR_${anexo.nombreArchivo}.txt`, errorBlob);
        }

        setArchivosProcesados(numeroArchivo);
        const nuevoProgreso = Math.round((numeroArchivo / totalAnexos) * 100);
        setProgreso(nuevoProgreso);
        
        await new Promise(resolve => setTimeout(resolve, usarBackend ? 100 : 200));
      }

      if (descargaCancelada.current) {
        console.log('⏹️ Cancelación solicitada antes de generar ZIP');
        throw new Error('DESCARGA_CANCELADA');
      }

      setEstado('🗜️ Comprimiendo archivos en formato ZIP...');
      console.log('\n🗜️  Generando archivo ZIP...');
      console.log(`   ✅ Éxitos: ${exitos}`);
      console.log(`   ❌ Fallos: ${fallos}`);
      
      const contenido = await zip.generateAsync({ 
        type: 'blob',
        compression: 'DEFLATE',
        compressionOptions: { level: 6 }
      });
      
      if (descargaCancelada.current) {
        console.log('⏹️ Cancelación solicitada después de generar ZIP');
        throw new Error('DESCARGA_CANCELADA');
      }
      
      const fecha = new Date().toISOString().split('T')[0];
      const hora = new Date().toLocaleTimeString('es-ES', { hour12: false }).replace(/:/g, '-');
      const nombreZip = `ANEXOS_OISS_${fecha}_${hora}.zip`;
      const tamanoMB = (contenido.size / 1024 / 1024).toFixed(2);
      
      console.log(`💾 Archivo ZIP generado: ${nombreZip} (${tamanoMB} MB)`);
      setEstado(`⬇️  Descargando archivo comprimido (${tamanoMB} MB)...`);
      
      saveAs(contenido, nombreZip);
      
      console.log('🎉 ¡Proceso de descarga completado!');
      setEstado('✅ ¡Descarga finalizada exitosamente!');
      
      setTimeout(() => {
        let mensaje;
        
        if (exitos === totalAnexos) {
          mensaje = `🎉 ¡DESCARGA COMPLETADA AL 100%!\n\n` +
                   `✅ ${totalAnexos} archivo(s) descargado(s) correctamente\n` +
                   `📁 ${fichasConAnexos.length} carpeta(s) creada(s)\n` +
                   `📦 Archivo: ${nombreZip}\n` +
                   `💾 Tamaño: ${tamanoMB} MB\n\n` +
                   `Se omitieron ${fichas.length - fichasConAnexos.length} ficha(s) sin anexos.`;
        } else if (exitos > 0) {
          mensaje = `📊 RESUMEN DE DESCARGA\n\n` +
                   `✅ Descargados correctamente: ${exitos} archivos\n` +
                   `❌ Con problemas: ${fallos} archivos\n` +
                   `📁 Carpetas creadas: ${fichasConAnexos.length}\n` +
                   `📦 Archivo generado: ${nombreZip}\n` +
                   `💾 Tamaño: ${tamanoMB} MB\n` +
                   `📋 ${fichas.length - fichasConAnexos.length} ficha(s) omitida(s) por no tener anexos\n\n`;
          
          if (archivosConProblemas.length > 0) {
            mensaje += `⚠️  ARCHIVOS CON PROBLEMAS:\n`;
            archivosConProblemas.slice(0, 3).forEach((archivo, idx) => {
              mensaje += `   ${idx + 1}. ${archivo.nombre}\n`;
            });
            if (archivosConProblemas.length > 3) {
              mensaje += `   ... y ${archivosConProblemas.length - 3} más\n`;
            }
          }
        } else {
          mensaje = `😔 No se pudo descargar ningún archivo.\n\n` +
                   `Por favor, revisa:\n` +
                   `1. Conexión a internet\n` +
                   `2. Que tu backend en Render esté ejecutándose\n` +
                   `3. URL del backend: ${BACKEND_URL}`;
        }
        
        alert(mensaje);
        
      }, 1000);
      
    } catch (error) {
      if (error.message === 'DESCARGA_CANCELADA') {
        console.log('⏹️ Descarga cancelada por el usuario');
        setEstado('❌ Descarga cancelada');
      } else {
        console.error('💥 ERROR CRÍTICO:', error);
        setEstado(`❌ Error: ${error.message.substring(0, 50)}`);
        
        alert(
          'Ocurrió un error durante el proceso.\n\n' +
          `Detalles: ${error.message}\n\n` +
          'Por favor, revisa la consola (F12) para más información.'
        );
      }
    } finally {
      setTimeout(() => {
        setDescargando(false);
        if (estado.includes('✅') || estado.includes('❌')) {
          setTimeout(() => {
            setEstado('');
          }, 2000);
        } else {
          setEstado('');
        }
        
        descargaCancelada.current = false;
      }, 2000);
    }
  };

  return (
    <>
    <button className='filter-section' onClick={handleDescargar}>
            <span>📥 Descargar Anexos {/*({fichas.length} {fichas.length === 1 ? 'ficha' : 'fichas'})*/}
            </span>
    </button>

{descargando && (
<div className='modal'>
  <div className='modal-contenido'>
    <div className="DA-container">
      {descargando && (
        <button
          onClick={cancelarDescarga}
          className="DA-cancel-button"
          title="Cancelar descarga"
        >
          x
        </button>
      )}
      
      <div className="DA-header">
        <div className="DA-icon">
          📥
        </div>
        <div className="DA-header-content">
          <h3 className="DA-title">
            Descarga Masiva de Anexos
          </h3>
          <p className="DA-subtitle">
            Descarga todos los archivos organizados por código contable
          </p>
        </div>
      </div>

      <button 
        onClick={handleDescargar}
        disabled={descargando || fichas.length === 0}
        className={`
          DA-button 
          ${descargando || fichas.length === 0 ? 'DA-button-disabled' : ''}
        `}
      >
        {descargando && (
          <>
            <span className="DA-spinner" />
            <span>Descargando... {progreso}%</span>
          </>
        ) }
      </button>

      {estado && (
        <div className={getEstadoClass()}>
          {estado}
        </div>
      )}

      {descargando && (
        <div className="DA-progress-container">
          <div className="DA-progress-header">
            <span>📊 Progreso de descarga</span>
            <span>{progreso}%</span>
          </div>
          <div className="DA-progress-bar-container">
            <div 
              className={getProgressBarClass()}
              style={{ width: `${progreso}%` }}
            >
              {progreso > 0 && progreso < 100 && (
                <div className="DA-progress-percentage">
                  {progreso}%
                </div>
              )}
            </div>
          </div>
          <div className="DA-progress-footer">
            <span>📄 Archivos: {archivosProcesados}/{totalArchivos}</span>
            <span>⚙️ {Math.round(progreso)}% completado</span>
          </div>
        </div>
      )}
    </div>
    </div>
    </div>)}
    </>
  );
}

export default DescargaAnexosButtonSimple;