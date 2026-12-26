import React, { useState } from 'react';
import { useParams } from "react-router-dom";
import * as XLSX from 'xlsx';
import { codigosPlan } from '../../data/webdata';
import { useUserAuth } from '../../context/UserAuthContext'; 
import './SubirFichasButton.css';

function SubirFichasButton({ user }) {
  const { REG } = useParams();
  const { guardarFicha } = useUserAuth(); 

  // Estados para el flujo del proceso
  const [showModal, setShowModal] = useState(false);
  const [fichasAEnviar, setFichasAEnviar] = useState([]);
  const [subiendo, setSubiendo] = useState(false);
  const [progreso, setProgreso] = useState(0);
  const [finalizado, setFinalizado] = useState(false);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file || !user) return;

    const cod4 = () => Math.floor((1 + Math.random()) * 0x10000).toString(16).substring(1).toUpperCase();

    const reader = new FileReader();
    reader.onload = (evt) => {
      const bstr = evt.target.result;
      const wb = XLSX.read(bstr, { type: 'binary' });
      const ws = wb.Sheets[wb.SheetNames[0]];
      const data = XLSX.utils.sheet_to_json(ws, { defval: "" });
      const procesadas = [];

      data.forEach((row) => {
        const getVal = (key) => {
          const foundKey = Object.keys(row).find(k => k.replace(/\s/g, '').includes(key.replace(/\s/g, '')));
          return foundKey ? row[foundKey] : "";
        };

        const fechaInicio = getVal("Fecha Inicio");
        const fechaFin = getVal("Fecha Fin");

        if (fechaInicio && fechaFin) {
          const nombreCortoExcel = getVal("Nombre Corto").toString().trim();
          const codContable = getVal("Código contable").toString().trim();
          
          // Lógica de Nombre Corto y Externa
          const partesOriginales = nombreCortoExcel.split('_');
          let nombreCortoProcesado = "";
          if (partesOriginales.length >= 3) {
            let partesRes = partesOriginales.slice(2);
            if (partesRes[partesRes.length - 1]?.length === 2) partesRes.pop();
            nombreCortoProcesado = partesRes.join('_');
          } else {
            nombreCortoProcesado = nombreCortoExcel;
          }

          let valorExterna = (partesOriginales[1]?.length > 1) ? `(${partesOriginales[1]})` : "";

          // Fechas y IDs
          const parseExcelDate = (d) => (!isNaN(d) && typeof d === 'number') ? new Date((d - 25569) * 86400 * 1000).getTime() : new Date(d).getTime();
          const tsInicio = parseExcelDate(fechaInicio);
          const tsFin = parseExcelDate(fechaFin);
          const yearFin = new Date(tsFin).getFullYear();
          const anio = yearFin.toString().slice(-2);
          
          let delegacionAsignada = (REG === "CPTAR") ? "CRCS" : REG;
          const idFinal = `${delegacionAsignada}${anio}-${cod4()}`;

          // Plan Estratégico
          const matchCod = codContable.match(/^\d+\.\d+\.\d+\./);
          const codPlan = matchCod ? matchCod[0] : "";
          const infoPlan = codigosPlan.find(item => item.cod === codPlan)?.desc || "";

          const activityJson = {
            "período": Array.from(new Set([new Date(tsInicio).getFullYear(), yearFin])),
            "cofinanciadora": getVal("Financiación"),
            "organizador": getVal("Organiza") || "OISS",
            "nombreCorto": nombreCortoProcesado,
            "subtipo": getVal("Subtipo"),
            "país": getVal("País realización"),
            "externa": valorExterna,
            "planEstratégico": [codPlan, infoPlan],
            "fechafinal": tsFin,
            "formato": getVal("Formato"),
            "CodPlanEstratégico": codPlan,
            "tipo": getVal("Tipología"),
            "id": idFinal,
            "modificación": Date.now(),
            "CodContable": codContable,
            "visualizaciones": getVal("Nº visualizaciones").toString() || "0",
            "localidad": getVal("Localidad realización"),
            "ponentes": [Number(getVal("Ponentes mujeres")) || 0, Number(getVal("Ponentes hombres")) || 0, 0, Number(getVal("Total Ponentes")) || 0],
            "tipoFicha": "publicada",
            "DescPlanEstratégico": infoPlan,
            "creado": Date.now() + procesadas.length, 
            "titulo": getVal("Nombre Completo"),
            "fechainicio": tsInicio,
            "delegación": delegacionAsignada,
            "enlaceActividad": getVal("Enlace ficha"),
            "participantes": [Number(getVal("Participantes Mujeres")) || 0, Number(getVal("Participantes Hombres")) || 0, 0,Number(getVal("Total Participantes")) || 0],
            "creador": [user.email, user.uid],
            "editor": [user.email, user.uid],
            "descripción": "-",
          };

          // PRESERVADO: Console log de cada objeto procesado
          console.log("Objeto procesado individualmente:", activityJson);
          
          procesadas.push(activityJson);
        }
      });

      setFichasAEnviar(procesadas);
      setProgreso(0);
      setFinalizado(false);
      setShowModal(true);
      e.target.value = null;
    };
    reader.readAsBinaryString(file);
  };

  const confirmarSubida = async () => {
    setSubiendo(true);
    let contador = 0;
    const total = fichasAEnviar.length;

    for (const ficha of fichasAEnviar) {
      await guardarFicha(ficha); 
      contador++;
      setProgreso(Math.round((contador / total) * 100));
    }

    setSubiendo(false);
    setFinalizado(true);
  };

    const cerrarModal = (callback) => {
        setShowModal(false);
        setSubiendo(false);
        setFinalizado(false);
        setProgreso(0);

        // Solo si pasaste el callback, lo ejecutamos al final
        if (callback && typeof callback === 'function') {
            callback();
        }
        };

  return (
    <>
      <input type="file" accept=".xlsx, .xls" onChange={handleFileUpload} style={{ display: 'none' }} id="upload-excel" />
      <label htmlFor="upload-excel">
        <button className="buttonRow filter-section" style={{ cursor: 'pointer' }} onClick={() => document.getElementById('upload-excel').click()}>
          📤 Subir Fichas Excel
        </button>
      </label>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content p-20">
            {!finalizado ? (
              <>
              <div className='cabeceraModal'>
                <h2>{subiendo ? "Subiendo a Firestore..." : "Confirmar importación"}</h2>
              </div>
              <hr  className="divisorModal" />
              <div className='mensajeModal'>
                <p>Se han detectado <strong>{fichasAEnviar.length}</strong> actividades válidas en el archivo ¿Desea incorporarlas a la base de datos en línea?</p>
                
                {subiendo && (
                  <div style={{ margin: '20px 0' }}>
                    <div style={{ background: '#f0f0f0', borderRadius: '10px', overflow: 'hidden' }}>
                      <div style={{ 
                        width: `${progreso}%`, 
                        height: '12px', 
                        background: '#28a745', 
                        transition: 'width 0.3s ease' 
                      }} />
                    </div>
                    <small style={{ display: 'block', marginTop: '5px' }}>{progreso}% completado</small>
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '20px' }}>
                  {!subiendo && (
                    <>
                      <div className="buttonModal hov" onClick={cerrarModal}>Cancelar</div>
                      <div className="buttonModal hov" onClick={confirmarSubida}>Confirmar y Subir</div>
                    </>
                  )}
                </div>
                </div>
              </>
            ) : (
              <>
                <div style={{ marginBottom: '20px', marginTop: '20px'  }}>
                  <i className="fa-solid fa-check-double" style={{ color: '#28a745', fontSize: '2.5rem' }}></i>
                </div>
                <h3 >¡Proceso Completado!</h3>
                <p>Las actividades se han guardado exitosamente en el repositorio.</p>
                <div className="buttonNew" onClick={() => cerrarModal(() => window.location.reload())} style={{ marginBottom: '20px', marginTop: '20px'  }}>Cerrar</div>
              </>
            )}
          </div>
        </div>
      )}

    </>
  );
}

export default SubirFichasButton;

/*
const activityJson = {
            "período": Array.from(new Set([yearInicio, yearFin])),
            "cofinanciadora": getVal("Financiación") || "",
            "organizador": getVal("Organiza") || "OISS",
            "nombreCorto": nombreCortoProcesado,
            "subtipo": getVal("Subtipo") || "",
            "país": getVal("País realización") || "",
            "externa": valorExterna,
            "planEstratégico": [codPlan, descPlan],
            "fechafinal": tsFin,
            "formato": getVal("Formato") || "",
            "fuentes": [],
            "destinatarios": [],
            "CodPlanEstratégico": codPlan,
            "tipo": getVal("Tipología") || "",
            "id": idFinal,
            "organizadorApoya": "",
            "modificación": Date.now(),
            "enfoque": [],
            "CodContable": codContable,
            "visualizaciones": getVal("Nº visualizaciones").toString() || "0",
            "organizadorDetalle": "",
            "localidad": getVal("Localidad realización") || "",
            "ponentes": [Number(getVal("Total Ponentes")) || 0, Number(getVal("Ponentes mujeres")) || 0, Number(getVal("Ponentes hombres")) || 0, 0],
            "tipoFicha": "publicada",
            "DescPlanEstratégico": descPlan,
            "creado": Date.now(),
            "verPlan": "1",
            "titulo": nombreCompleto,
            "fechainicio": tsInicio,
            "delegación": delegacionAsignada,
            "enlaceActividad": getVal("Enlace ficha") || "",
            "participantes": [Number(getVal("Total Participantes")) || 0, Number(getVal("Participantes Mujeres")) || 0, Number(getVal("Participantes Hombres")) || 0, 0],
            "creador": [user.email, user.uid],
            "editor": [user.email, user.uid],
            "organizadorOtro": "",
            "descripción": "-",
          };

          */