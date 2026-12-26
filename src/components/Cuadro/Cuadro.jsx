import React, { useState, useEffect, useMemo } from 'react'
import { useUserAuth } from '../../context/UserAuthContext';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './Cuadro.css'
import LimitarPalabras from '../LimitarPalabras/LimitarPalabras';
import ResaltarTexto from '../ResaltarTexto/ResaltarTexto';
import ModalAnexos from "../ModalAnexos/ModalAnexos"
import QrFicha from '../QrFicha/QrFicha';


function Cuadro({ nivelUsuarioS, user, REG, YEAR, fichas, loading, codigosPlan, enCurso, aniosUnicos, hayCiapat, hayExternas, hayFichaIncompleta }) {

  const { timestampToDate, OISSCentro } = useUserAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [verModalAnexos, setVermodalAnexos] = useState(false)
  const [fichaModal, setfichaModal] = useState()
  const [titleText, setTitleText] = useState()

  // 1. ESTADOS PARA EL FILTRO
  const [busqueda, setBusqueda] = useState("")
  const [filtroOE, setFiltroOE] = useState("TODAS")
  const [filtroTipo, setFiltroTipo] = useState("TODOS")
  const [filtroEstado, setFiltroEstado] = useState("TODOS")

  useEffect(() => {
    setTitleText("Cuadro de actvidades " + OISSCentro[REG] + " " + YEAR)
    document.title = titleText
  }, [titleText])

  // Extraer tipos de actividad únicos dinámicamente para el <select>
  const tiposDisponibles = useMemo(() => {
    if (!fichas) return [];
    return [...new Set(fichas.map((f) => f.tipo).filter(Boolean))].sort();
  }, [fichas]);

 
// 2. LÓGICA DE FILTRADO MEMOIZADA
  const fichasFiltradas = useMemo(() => {
    if (!fichas) return [];

    // Normaliza texto para ignorar mayúsculas y tildes/acentos
    const normalizar = (texto) =>
      (texto || "")
        .toString()
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

    const rawQuery = busqueda.trim();
    const primeraLetra = rawQuery.charAt(0);
    const empiezaConComilla = primeraLetra === '"' || primeraLetra === "'";

    // Detecta si abrió comillas pero todavía no las cerró
    const comillaAbiertaSinCerrar =
      empiezaConComilla &&
      (rawQuery.length === 1 || !rawQuery.endsWith(primeraLetra));

    // Detecta si las comillas ya están cerradas (ej: "palabra" o 'frase')
    const esExacta =
      empiezaConComilla &&
      rawQuery.length >= 2 &&
      rawQuery.endsWith(primeraLetra);

    // Si la comilla está abierta sin cerrar, dejamos q vacío para no filtrar por texto aún
    const q = comillaAbiertaSinCerrar
      ? ""
      : normalizar(esExacta ? rawQuery.slice(1, -1).trim() : rawQuery);

    // Expresión regular para buscar palabra o frase exacta delimitada
    let regexExacta = null;
    if (esExacta && q) {
      const escapado = q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      regexExacta = new RegExp(`(?:^|[^a-z0-9ñ])${escapado}(?:$|[^a-z0-9ñ])`, "i");
    }

    return fichas.filter((ficha) => {
      const textoDescripcionVisible = ficha.externa
        ? ficha.externa
        : ficha.abstract
        ? ficha.abstract
        : ficha.descripción;

       // Unimos solo los campos visibles de la ficha en un solo texto normalizado
       const textoCompletoFicha = normalizar(
        [
          ficha.titulo,
          textoDescripcionVisible,
          ficha.CodContable,
          ficha.organizadorDetalle,
          ficha.organizadorApoya,
          ficha.localidad,
          Array.isArray(ficha.destinatarios)
            ? ficha.destinatarios.join(", ")
            : ficha.destinatarios,
        ].join(" ")
      );

      // Si hay búsqueda exacta usa la RegExp; si no, usa .includes() tradicional
      const coincideTexto = !q
        ? true
        : esExacta
        ? regexExacta.test(textoCompletoFicha)
        : textoCompletoFicha.includes(q);

      // Filtro por OE / OT (primer dígito de CodPlanEstratégico)
      const oeFicha = (ficha.CodPlanEstratégico || "").charAt(0);
      const coincideOE = filtroOE === "TODAS" || oeFicha === filtroOE;

      // Filtro por Tipo de actividad
      const coincideTipo = filtroTipo === "TODOS" || ficha.tipo === filtroTipo;

      // Filtro por Estado
      const esEnCurso = ficha.tipoFicha === "encurso";
      const esExterna = Boolean(ficha.externa && ficha.externa !== "");
      const coincideEstado =
        filtroEstado === "TODOS" ||
        (filtroEstado === "EN_CURSO" && esEnCurso) ||
        (filtroEstado === "EXTERNA" && esExterna) ||
        (filtroEstado === "FINALIZADO" && !esEnCurso && !esExterna);

      return coincideTexto && coincideOE && coincideTipo && coincideEstado;
    });
  }, [fichas, busqueda, filtroOE, filtroTipo, filtroEstado]);


// 3. RENDERIZADO DE FICHAS AGRUPADAS USANDO fichasFiltradas
  const fichasFinales = useMemo(() => {
    return codigosPlan.map((cod) => {

      // Cambiado de fichas.filter a fichasFiltradas.filter
      const fichasElegidas = fichasFiltradas.filter((ficha) => ficha.CodPlanEstratégico === cod.cod);

      if (fichasElegidas.length > 0) {

        const publicoUnido = (publico) => {
          if (Array.isArray(publico)) return publico.join(", ");
          if (typeof publico === "string") return publico;
          return "";
        };

        const OEyRes = (codigo) => {
          const OE = codigo.charAt(0)
          if (OE < 6) {
            var Res = codigo.slice(0, 3);
          } else {
            var Res = codigo.slice(2, 3);
          }

          return (
            <>
              {OE < 6 ?
                <p className='mt-5'>(OE{OE} - R{Res})</p>
                :
                <p className='mt-5'>(OT{OE} - R{Res})</p>
              }
            </>
          )
        }

        return (
          <div className='' key={cod.cod}>
            <div className=''>
              <h3 className=" mt-10 mb-10 fw300">{cod.cod} {cod.desc}</h3>
              <div className="c-headRow c-bb c-bt c-bl c-br">
                <span className='c-codigo'>Código / Orientación</span>
                <span className='c-tipo'>Tipo de actividad</span>
                <span className='c-titulo'>Título de la actividad</span>
                <span className='c-descripcion'>Descripción de la actividad</span>
                <span className='c-publico'>Público objetivo</span>
                <span className='c-formato'>Formato</span>
                <span className='c-organizado'>Organizado</span>
                <span className='c-personas'>N.º de pers.</span>
                <span className='c-lugar'>Lugar</span>
                <span className='c-fecha'>Fecha</span>
              </div>
            </div>
            {fichasElegidas?.map((ficha) => {
              const rutaFicha = `/ficha/${REG}/${ficha.id}-${ficha.creado}`;

              return (
                <React.Fragment key={ficha.creado}>
                  <div className={`border-cuadro c-fileRow c-bt c-bb c-bl c-br ${ficha.tipoFicha === "encurso" && "yellow"} ${ficha.externa !== undefined && ficha.externa !== "" && "LightBlue"}`}>
                    <span className='c-codigo'>
                      <ResaltarTexto texto={ficha.CodContable} busqueda={busqueda} />
                      <p>
                        {OEyRes(ficha.CodPlanEstratégico)}
                        <Link className="badjeRow c-green" to={rutaFicha}>ficha</Link>
                        {!location.pathname.includes('ANUARIO') && (nivelUsuarioS.administrador || nivelUsuarioS.nivel == 1) && (
                          <Link className="badjeRow c-gray" to={`/control/${REG}/${ficha.id}-${ficha.creado}`}>editar</Link>
                        )}
                      </p>
                      <Link to={rutaFicha} target='_blank'>
                        <QrFicha urlFicha={rutaFicha} />
                      </Link>
                      {/*rutaFicha*/}
                    </span>

                    <span className='c-tipo'><p>{ficha.tipo}</p>{ficha.subtipo && `(${ficha.subtipo})`}</span>
                    <span className='c-titulo'>
                      <ResaltarTexto texto={ficha.titulo} busqueda={busqueda} />
                    </span>

                    <span className='c-descripcion'>
                      <div className="limitar-palabras-container">
                        <div className='descripción-cuadro'>
                          {ficha.externa ? (
                            <div>
                              ACTIVIDAD EXTERNA: <ResaltarTexto texto={ficha.externa} busqueda={busqueda} />
                            </div>
                          ) : ficha.tipoFicha === "encurso" ? (
                            ficha.abstract ? (
                              <div>
                                CONVENIO o "EN CURSO" (SIN FICHA). <ResaltarTexto texto={ficha.abstract} busqueda={busqueda} />
                              </div>
                            ) : (
                                <LimitarPalabras
                                    texto={`CONVENIO o "EN CURSO" (SIN FICHA). ${ficha.descripción}`}
                                    cantidadPalabras={150}
                                    cantidadRenglones={30}
                                    busqueda={busqueda}
                                />
                                )
                                ) : ficha.abstract ? (
                                <div className="abstract-container">
                                <ResaltarTexto texto={ficha.abstract} busqueda={busqueda} />
                                </div>
                                ) : (
                                <LimitarPalabras
                                texto={ficha.descripción}
                                cantidadPalabras={50}
                                cantidadRenglones={15}
                                busqueda={busqueda}
                                />
                                )}
                        </div>

                        <div className="botones-acciones-cuadro">
                          {ficha.abstract && (
                            <div className="tooltip-container">
                              <button className="ver-completo-btn" disabled>
                                descripción completa
                              </button>
                              <div className="tooltip-content">
                                <div dangerouslySetInnerHTML={{ __html: ficha.descripción }} />
                              </div>
                            </div>
                          )}
                          <div className="tooltip-container">
                            <button className="ver-adjuntos-btn">
                              <Link to={rutaFicha} target='_blank'>
                                abrir ficha
                              </Link>
                            </button>
                          </div>
                          <div className="tooltip-container">
                            <button className="ver-adjuntos-btn" onClick={() => { handleAnexos(ficha); }}>
                              ver anexos
                            </button>
                          </div>
                        </div>
                      </div>
                    </span>

                    <span className='c-publico'>
                      <ResaltarTexto texto={publicoUnido(ficha.destinatarios)} busqueda={busqueda} />
                    </span>
                    <span className='c-formato'>{ficha.formato}</span>
                    <span className='c-organizado'>
                      <ResaltarTexto texto={ficha.organizadorDetalle} busqueda={busqueda} />{' '}
                      {ficha.organizadorApoya && <>(apoya: <ResaltarTexto texto={ficha.organizadorApoya} busqueda={busqueda} />)</>}
                    </span>
                    <span className='c-personas'>{ficha.participantes[3] + ficha.ponentes[3] > 0 ? ficha.participantes[3] + ficha.ponentes[3] : "N/A"}</span>
                    <span className='c-lugar'>
                      {ficha.localidad != "N/A" && <ResaltarTexto texto={ficha.localidad} busqueda={busqueda} />}, {ficha.país == "Otro" ? "Iberoamérica" : ficha.país}
                    </span>
                    <span className='c-fecha'>{timestampToDate(ficha.fechainicio)} {ficha.fechainicio != ficha.fechafinal && `al ${timestampToDate(ficha.fechafinal)}`}</span>
                  </div>
                </React.Fragment>
              );
            })}

            <div className="mb-10 salto-pag" />

          </div>
        );
      }
      return null;
    });
  }, [codigosPlan, fichasFiltradas, busqueda, REG, location.pathname, nivelUsuarioS, timestampToDate]);


  const handleAnexos = (ficha) => {
    setfichaModal(ficha)
    setVermodalAnexos(true)
  }

  const hayFiltrosActivos = busqueda !== "" || filtroOE !== "TODAS" || filtroTipo !== "TODOS" || filtroEstado !== "TODOS";

  const limpiarFiltros = () => {
    setBusqueda("");
    setFiltroOE("TODAS");
    setFiltroTipo("TODOS");
    setFiltroEstado("TODOS");
  };

  return (
    <>
      {/* MODALES */}
      {verModalAnexos && <ModalAnexos setVermodalAnexos={setVermodalAnexos} fichaModal={fichaModal} REG={REG} nivelUsuarioS={nivelUsuarioS} />}
      {/* FIN MODALES*/}

      <table id="">
        <thead>
          <tr>
            <td>
              <div className="header-space-cuadro">&nbsp;</div>
            </td>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>

              {/*INICIA CONTENIDO CUADRO//////////////////////////////////////////+*/}
              <h2 className='fw300'>Cuadro de actvidades {OISSCentro[REG]} {YEAR}</h2>
              <div className="panel-header mt-5 fijo-menu">
                <Link onClick={() => navigate(-1)} to={`/actvidades/${YEAR}/${REG}`}><div className="buttonNew ml-0"><i className="fa-solid fa-arrow-left"></i></div></Link>

                {!location.pathname.includes('ANUARIO') &&
                  <>
                    {fichas.length > 0 &&
                      <Link to={`/stats/${YEAR}/${REG}`}><div className="buttonNew ml-0">Estadísticas'{YEAR.slice(-2)}</div></Link>
                    }

                    {aniosUnicos.map((anio) => {
                      if (anio != YEAR) {
                        return <Link key={anio} to={`/cuadro/${anio}/${REG}`}><div className="buttonNew ml-0">{anio}</div></Link>
                      }
                      return null;
                    })}

                    <div className="buttonNew ml-0" onClick={() => window.print()}><i className="fa-solid fa-print"></i></div>
                  </>
                }
                <h2 className='fw300'>Cuadro de actvidades {OISSCentro[REG]} {YEAR}</h2>
                <div className="labels">
                  {enCurso &&
                    <>
                      <div id="square" />
                      <p>en curso/convenios</p>
                    </>
                  }
                  {hayExternas &&
                    <>
                      <div id="square" className='orangeBack' />
                      <p>externas</p>
                    </>
                  }
                  {hayFichaIncompleta &&
                    <>
                      <div id="square" className='redBack' />
                      <p>fechas o incompleta</p>
                    </>
                  }
                </div>
              </div>

              <div className='cuadro'>
                <div className='cuadroTitulo'>
                  <div>
                    <h2 className='fw300'>Cuadro de actvidades {OISSCentro[REG]} {YEAR}</h2>
                  </div>

                  <div className="labels">
                    {enCurso &&
                      <>
                        <div id="square" />
                        <p>en curso/convenios</p>
                      </>
                    }
                    {hayExternas &&
                      <>
                        <div id="square" className='orangeBack' />
                        <p>externas</p>
                      </>
                    }
                    {hayFichaIncompleta &&
                      <>
                        <div id="square" className='redBack' />
                        <p>fechas o incompleta</p>
                      </>
                    }
                  </div>
                </div>

                {/* 4. FORMULARIO / BARRA DE FILTROS (Oculto en impresión y en vista ANUARIO si lo deseas) */}
                {fichas.length > 0 && !location.pathname.includes('ANUARIO') && (
                  <div
                    className="panel-filtros no-print-filter mt-10"
                    style={{
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "10px",
                      alignItems: "center",
                      padding: "12px 15px",
                      marginBottom: "15px",
                      backgroundColor: "#f8f9fa",
                      border: "1px solid #dee2e6",
                      borderRadius: "6px"
                    }}
                  >
                    <input
                      type="text"
                      placeholder="Buscar por título, código, descripción, organizador..."
                      value={busqueda}
                      onChange={(e) => setBusqueda(e.target.value)}
                      style={{
                        flex: "1 1 250px",
                        padding: "7px 12px",
                        border: "1px solid #ccc",
                        borderRadius: "4px",
                        fontSize: "14px"
                      }}
                    />

                    <select
                      value={filtroOE}
                      onChange={(e) => setFiltroOE(e.target.value)}
                      style={{ padding: "7px 10px", border: "1px solid #ccc", borderRadius: "4px", fontSize: "14px" }}
                    >
                      <option value="TODAS">Todas las OE / OT</option>
                      <option value="1">OE 1</option>
                      <option value="2">OE 2</option>
                      <option value="3">OE 3</option>
                      <option value="4">OE 4</option>
                      <option value="5">OE 5</option>
                      <option value="6">OT 6</option>
                    </select>

                    <select
                      value={filtroTipo}
                      onChange={(e) => setFiltroTipo(e.target.value)}
                      style={{ padding: "7px 10px", border: "1px solid #ccc", borderRadius: "4px", fontSize: "14px" }}
                    >
                      <option value="TODOS">Todos los tipos</option>
                      {tiposDisponibles.map((tipo) => (
                        <option key={tipo} value={tipo}>
                          {tipo}
                        </option>
                      ))}
                    </select>

                    <select
                      value={filtroEstado}
                      onChange={(e) => setFiltroEstado(e.target.value)}
                      style={{ padding: "7px 10px", border: "1px solid #ccc", borderRadius: "4px", fontSize: "14px" }}
                    >
                      <option value="TODOS">Todos los estados</option>
                      <option value="FINALIZADO">Con ficha / Finalizada</option>
                      <option value="EN_CURSO">En curso / Convenios</option>
                      <option value="EXTERNA">Actividades externas</option>
                    </select>

                    {hayFiltrosActivos && (
                      <button
                        type="button"
                        onClick={limpiarFiltros}
                        style={{
                          padding: "7px 12px",
                          backgroundColor: "#e2e8f0",
                          border: "1px solid #cbd5e1",
                          borderRadius: "4px",
                          cursor: "pointer",
                          fontSize: "13px",
                          fontWeight: "500"
                        }}
                      >
                        Limpiar ({fichasFiltradas.length}/{fichas.filter((f) => f.tipoFicha !== "encurso").length})
                      </button>
                    )}

                    {!hayFiltrosActivos && (
  <span style={{ fontSize: "13px", color: "#666", marginLeft: "auto" }}>
    {fichas.filter((f) => f.tipoFicha !== "encurso").length} actividades válidas
  </span>
)}
                  </div>
                )}

                {fichasFinales}

                {/* Mensaje si hay fichas en el año, pero el filtro no arrojó resultados */}
                {fichas.length > 0 && fichasFiltradas.length === 0 && (
                  <div className="sinFichas" style={{ padding: "20px", textAlign: "center" }}>
                    <h3>No se encontraron actividades que coincidan con los filtros aplicados.</h3>
                    <button type="button" onClick={limpiarFiltros} className="buttonNew mt-10">
                      Restablecer filtros
                    </button>
                  </div>
                )}
              </div>

              {fichas.length == 0 &&
                <div className="sinFichas">
                  <h3>No se han subido fichas de actividades para este Centro o Delegación.</h3>
                </div>
              }
              {/*FINAL CONTENIDO CUADRO//////////////////////////////////////////+*/}
            </td>
          </tr>
        </tbody>
        <tfoot>
          <tr>
            <td>
              <div className="footer-space-cuadro">&nbsp;</div>
            </td>
          </tr>
        </tfoot>
      </table>
    </>
  )
}

export default Cuadro

