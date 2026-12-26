import React, { useState, useMemo, useRef } from 'react';
import { Link } from 'react-router-dom';
import QrFicha from '../QrFicha/QrFicha';

// ============================================================================
// DATOS CONSOLIDADOS - GESTIÓN 2026 CENTRO REGIONAL CONO SUR (OISS)
// ============================================================================

const KPIS_PRINCIPALES = [
  {
    id: 'actividades',
    titulo: 'Actividades Gestionadas',
    valor: '79',
    subtexto: '+21,53% vs. año 2025 (65)',
    color: '#0066B3',
    icono: '📊',
  },
  {
    id: 'asistentes',
    titulo: 'Asistentes Totales',
    valor: '1.519',
    subtexto: '56,5% Mujeres (858) · 43,5% Hombres (661)',
    color: '#218C44',
    icono: '👥',
  },
  {
    id: 'ponentes',
    titulo: 'Ponentes y Expertos/as',
    valor: '97',
    subtexto: '58,8% Hombres (57) · 41,2% Mujeres (40)',
    color: '#0066B3',
    icono: '🎙️',
  },
  {
    id: 'transversales',
    titulo: 'Enfoques Transversales',
    valor: '79',
    subtexto: 'Género (30) · Huella (23) · Accesibilidad (26)',
    color: '#218C44',
    icono: '🌱',
  },
];

const ORIENTACIONES_ESTRATEGICAS = [
  { codigo: 'OE.1', nombre: 'Sostenibilidad, Promoción de la SST y Formalización', cantidad: 32, porcentaje: 40.51, color: '#0066B3' },
  { codigo: 'OE.3', nombre: 'Buena Gobernanza, Judicialización y Transformación Digital', cantidad: 27, porcentaje: 34.18, color: '#218C44' },
  { codigo: 'OE.5', nombre: 'Atención Colectivos Vulnerables, Autonomía e Inclusión (CIAPAT)', cantidad: 14, porcentaje: 17.72, color: '#16A34A' },
  { codigo: 'OE.4', nombre: 'Calidad y Humanización en Salud', cantidad: 5, porcentaje: 6.33, color: '#0284C7' },
  { codigo: 'OT.6', nombre: 'Modernización Interna y Gestión de Calidad', cantidad: 1, porcentaje: 1.27, color: '#475569' },
  { codigo: 'OE.2', nombre: 'Internacionalización y CMISS ', cantidad: 0, porcentaje: 0.0, color: '#94A3B8' },
];


const TIPOLOGIAS_DATA = [
  { tipo: 'Asesoramiento', codigo: 'A', cantidad: 30, porcentaje: 37.97, color: '#0066B3', subtipos: 'Informes (25), Otros (4), Asistencia Técnica (1)' },
  { tipo: 'Evento', codigo: 'E', cantidad: 18, porcentaje: 22.78, color: '#218C44', subtipos: 'Conversatorios (7), Jornadas (6), Encuentros (3), Foros (1), Reuniones (1)' },
  { tipo: 'Formación', codigo: 'F', cantidad: 16, porcentaje: 20.25, color: '#16A34A', subtipos: 'Cursos (6), Visitas de Estudio (5), Talleres (4), Diplomados (1)' },
  { tipo: 'Producto', codigo: 'P', cantidad: 14, porcentaje: 17.72, color: '#0284C7', subtipos: 'Informes (9), Protocolos (2), Software/Otros (2), Estudios (1)' },
  { tipo: 'Comunicación', codigo: 'C', cantidad: 1, porcentaje: 1.27, color: '#64748B', subtipos: 'Redes Sociales y Difusión Institucional (1)' },
];

const CONVENIOS_DESTACADOS = [
  {
    id: 'srt',
    titulo: 'Convenio Marco OISS – SRT (24 Proyectos)',
    codigo: 'CONVE-2026-10493009-APN-GG#SRT',
    entidad: 'Superintendencia de Riesgos del Trabajo (Argentina)',
    estado: 'En ejecución / Prórroga 2027',
    resumen:
      'Transformación digital integral del sistema de riesgos del trabajo: sustitución de Lotus Notes en Comisiones Médicas, aplicación web con IA (Microsoft Azure) para el Nuevo Baremo (Decreto PEN N.º 549/25), Red RAIP de Prevención 4.0, sistema de alertas tempranas en Power BI e infraestructura privada de IA local.',
    hitos: [
      'Rediseño del Módulo de Salud Mental (EDSM/IESM/ITSM) bajo metodología Scrum.',
      'Desarrollo de ponderador web con IA para grados de incapacidad laboral.',
      'Sistema de Indicadores de Litigiosidad por aglomerados urbanos y matriz ROI en Prevención 4.0.',
      'Reingeniería del Formulario Único de Prevención (Módulo Cancerígenos) y SVCC.',
    ],
  },
  {
    id: 'anses',
    titulo: 'Optimización del Sistema Integrado de Información y Regímenes Previsionales',
    codigo: 'Convenio OISS – ANSES (Aseosría técnica)',
    entidad: 'Administración Nacional de la Seguridad Social (ANSES)',
    estado: 'En curso (hasta 31-12-2026)',
    resumen:
      'Asesoría técnica y estudios comparados para evaluar la legitimidad, equidad y sostenibilidad fiscal de los regímenes previsionales especiales y diferenciales en Argentina e Iberoamérica.',
    hitos: [
      'Tipología y criterios objetivos de legitimidad frente a siete países iberoamericanos.',
      'Medición de brechas por colectivos laborales y contraste con España, Portugal y Andorra.',
      'Análisis en desarrollo sobre regímenes diferenciales por tareas penosas, insalubres o peligrosas.',
    ],
  },
  {
    id: 'gcba',
    titulo: 'Reforma Laboral y Transferencia del Fuero a la CABA',
    codigo: 'Convenio OISS – GCBA-SSRG',
    entidad: 'Gobierno de la Ciudad Autónoma de Buenos Aires (GCBA)',
    estado: 'En curso (hasta 31-12-2026)',
    resumen:
      'Asistencia técnica al Ministerio de Justicia y Subsecretaría de Relaciones Gubernamentales para evaluar el impacto de la Ley 27.802, reducir la litigiosidad e implementar el traspaso de la justicia laboral a la CABA.',
    hitos: [
      'Hoja de ruta normativa, fortalecimiento del CLAP y creación del Cuerpo Médico Forense.',
      'Libro de Recomendaciones validado por expertos para una justicia laboral porteña ágil e interoperable.',
      'Adenda sobre trabajo en plataformas, protección social, siniestralidad vial y dimensionamiento de juzgados ',
    ],
  },
  {
    id: 'ceamse',
    titulo: 'Asistencia Técnica ESG y Economía Circular',
    codigo: 'Convenio Específico OISS – CEAMSE',
    entidad: 'Coordinación Ecológica Área Metropolitana Sociedad del Estado',
    estado: 'Finalizado (4 Informes)',
    resumen:
      'Acompañamiento técnico para la transición desde un modelo tradicional de disposición final de residuos hacia un complejo industrial basado en bioenergía, economía circular y elegibilidad ante la banca multilateral (CAF).',
    hitos: [
      'Informe 1: Transición Justa (OIT), benchmarking internacional (SUEZ, Veolia) y financiamiento verde.',
      'Informe 2: Mapa productivo del AMBA, contexto socio-laboral y negociación colectiva con enfoque de género.',
      'Informe 3: Diagnóstico de SST ante riesgos biológicos, químicos y sensórica IA (Visión Zero).',
      'Informe 4: Implementación del Convenio 190 de la OIT contra violencia y acoso (Ley 27.580) para mujeres recicladoras.',
    ],
  },
  {
    id: 'cordoba',
    titulo: 'Modernización de Capital Humano y Empleo',
    codigo: 'Convenio Específico N.º 1 – Municipalidad de Córdoba',
    entidad: 'Secretaría de Administración Pública y Capital Humano',
    estado: 'En curso (hasta 31-12-2026)',
    resumen:
      'Estudios técnicos sobre transición demográfica, envejecimiento activo, impacto de las reformas laborales nacionales (Ley 27.802) y formalización del empleo independiente.',
    hitos: [
      'Estrategias de economía plateada, economía del cuidado y desarrollo productivo como hub de innovación.',
      'Impulso al empleo verde, economía circular y prevención de riesgos en transporte y recolección de residuos.',
      'Políticas de formalización para trabajadores independientes, empleo juvenil y aplicación de los Convenios 190 y 192 de la OIT.',
    ],
  },
  {
    id: 'tdf',
    titulo: 'Interoperabilidad y Gobierno Abierto',
    codigo: 'Convenio Prorrogado OISS – AITF',
    entidad: 'Agencia de Innovación de Tierra del Fuego, Antártida e Islas del Atlántico Sur',
    estado: 'Prórroga 24 meses (hasta 12-2027)',
    resumen:
      'Programa Provincial de Bases de Datos para integrar y optimizar sistemas de información pública en 10 áreas estratégicas (historial laboral, salud, educación e identidad digital).',
    hitos: [
      'Eliminación de duplicidades administrativas y trazabilidad ciudadana.',
      'Evaluación de políticas públicas basada en datos interoperables.',
    ],
  },
];


// ============================================================================
// ACTORES CONSOLIDADOS EN TODAS LAS ACTIVIDADES DE LA GESTIÓN 2026 (79 ACTIVIDADES)
// ============================================================================

export const ALCANCE_SECTORES_CONSOLIDADO = [
  {
    id: 'sector_publico',
    grupo: 'Sector Público y Gubernamental',
    perfiles: 'Representantes y personal de instituciones públicas y gobierno',
    actividades: 42,
    porcentajeActividades: 53.2, // 42 / 79
    color: '#0066B3',
  },
  {
    id: 'miembros_oiss',
    grupo: 'Instituciones Miembros y Equipo OISS',
    perfiles: 'Organismos miembros de la OISS y equipos técnicos internos',
    actividades: 42,
    porcentajeActividades: 53.2, // 42 / 79
    color: '#218C44',
  },
  {
    id: 'academia_expertos',
    grupo: 'Especialistas, Docentes y Academia',
    perfiles: 'Personal experto, docentes universitarios y estudiantes',
    actividades: 19,
    porcentajeActividades: 24.1, // 19 / 79
    color: '#0284C7',
  },
  {
    id: 'sociedad_civil',
    grupo: 'Sociedad Civil y Entidades sin Ánimo de Lucro',
    perfiles: 'Organizaciones sociales, fundaciones y redes comunitarias',
    actividades: 13,
    porcentajeActividades: 16.5, // 13 / 79
    color: '#16A34A',
  },
  {
    id: 'sector_privado',
    grupo: 'Sector Privado y Empresarial',
    perfiles: 'Cámaras, empresas, ART y profesionales del sector privado',
    actividades: 11,
    porcentajeActividades: 13.9, // 11 / 79
    color: '#0D9488',
  },
  {
    id: 'publico_general',
    grupo: 'Ciudadanía y Público en General',
    perfiles: 'Participación abierta a la comunidad en conversatorios y ferias',
    actividades: 10,
    porcentajeActividades: 12.7, // 10 / 79
    color: '#475569',
  },
];

// Desglose actualizado de las 157 menciones totales distribuidas en las 7 categorías
export const MENCIONES_7_CATEGORIAS = {
  totalMenciones: 157,
  categorias: [
    {
      id: 'publico',
      etiquetaCorta: 'Sector Público',
      nombreCompleto: 'Representantes y personal de instituciones públicas y gobierno',
      menciones: 51, // +3 de 3.1.5.1.A
      porcentaje: 32.5,
      color: '#0066B3',
    },
    {
      id: 'miembros',
      etiquetaCorta: 'Inst. Miembros OISS',
      nombreCompleto: 'Instituciones miembros de la OISS y equipos técnicos',
      menciones: 41, // +1 de 3.1.5.1.A y +1 de 4.2.4.1.A
      porcentaje: 26.1,
      color: '#218C44',
    },
    {
      id: 'expertos',
      etiquetaCorta: 'Expertos',
      nombreCompleto: 'Personal experto y referentes técnicos',
      menciones: 15, // +1 de 3.1.5.1.A, +1 de 4.2.4.1.B, +1 de 5.1.3.1.J
      porcentaje: 9.6,
      color: '#0284C7',
    },
    {
      id: 'privado',
      etiquetaCorta: 'Sector Privado',
      nombreCompleto: 'Sector privado y empresarial',
      menciones: 13, // +1 de 4.2.4.1.B
      porcentaje: 8.3,
      color: '#0D9488',
    },
    {
      id: 'ong',
      etiquetaCorta: 'ONG / Social',
      nombreCompleto: 'Organizaciones de la sociedad civil y entidades sin ánimo de lucro',
      menciones: 13, // +1 de 4.2.4.1.A y +1 de 5.1.3.1.J
      porcentaje: 8.3,
      color: '#16A34A',
    },
    {
      id: 'ciudadania',
      etiquetaCorta: 'Público Gral.',
      nombreCompleto: 'Público en general y ciudadanía',
      menciones: 10, // +1 de 5.1.3.1.J
      porcentaje: 6.4,
      color: '#475569',
    },
    {
      id: 'academia',
      etiquetaCorta: 'Academia / Estudiantes',
      nombreCompleto: 'Docentes universitarios, investigadores y estudiantes',
      menciones: 14, // +2 de 5.2.1.1.J (Docentes academia + Estudiantes)
      porcentaje: 8.9,
      color: '#6366F1',
    },
  ],
};


// ============================================================================
// CATÁLOGO MAESTRO CON LAS ACTIVIDADES DE LA GESTIÓN 2026
// ============================================================================
const CATALOGO_ACTIVIDADES = [
  {
    codigo: '1.1.2.1.A',
    oe: 'OE.1',
    tipo: 'Evento',
    subtipo: 'Conversatorio',
    titulo: 'Conversatorio Abierto: "Baja Natalidad y Mayor Longevidad: Los nuevos desafíos de la seguridad social ante el cambio demográfico"',
    contraparte: 'Asociación Civil Gobierno Abierto',
    formato: 'Híbrida (retransmisión en directo)',
    lugar: 'Buenos Aires, Argentina',
    fechas: '17-08-2026',
    estado: 'Finalizado',
    participantes: '68',
    descripcion: 'Conversatorio junto a Gobierno Abierto sobre el impacto del envejecimiento poblacional y caída de natalidad, destacando la necesidad de políticas preventivas, financiamiento alternativo y entornos laborales intergeneracionales.',
    ruta: '/ficha/CRCS/CRCS27-8593-1789743513440',
  },
  {
    codigo: '1.1.2.1.B',
    oe: 'OE.1',
    tipo: 'Evento',
    subtipo: 'Jornada',
    titulo: 'Jornada "Seguridad social, protección en salud y nuevos horizontes"',
    contraparte: 'CR Cono Sur',
    formato: 'Presencial',
    lugar: 'Buenos Aires, Argentina',
    fechas: '21-10-2026',
    estado: 'Finalizado',
    participantes: '98',
    descripcion: 'Jornada multisectorial sobre riesgos laborales, sostenibilidad financiera en salud y reforma previsional, concluyendo la necesidad de políticas de Estado consensuadas basadas en evidencia comparada regional.',
    ruta: '/ficha/CRCS/CRCS26-7549-1792769094384',
  },
  {
    codigo: '1.2.1.1.D',
    oe: 'OE.1',
    tipo: 'Formación',
    subtipo: 'Curso',
    titulo: 'Capacitación "Una mirada integral sobre la seguridad social, el trabajo rural y la sostenibilidad" (Convenio OISS - RENATRE)',
    contraparte: 'RENATRE',
    formato: 'Híbrida (retransmisión en directo)',
    lugar: 'Buenos Aires, Argentina',
    fechas: '16-04-2026 al 23-07-2026',
    estado: 'Finalizado',
    participantes: '136',
    descripcion: 'Ciclo federal de capacitaciones OISS-RENATRE en quince encuentros sobre seguridad social, trabajo rural decente, formalización laboral, prevención de riesgos y análisis del sistema previsional argentino.',
    ruta: '/ficha/CRCS/CRCS26-1EE6-1789480309432',
  },
  {
    codigo: '1.2.1.1.E',
    oe: 'OE.1',
    tipo: 'Formación',
    subtipo: 'Curso',
    titulo: 'Capacitación virtual "Ley 27.802 de Modernización Laboral"',
    contraparte: 'IDISS - OISS',
    formato: 'Virtual sincrónica',
    lugar: 'Buenos Aires, Argentina',
    fechas: '09-09-2026 al 07-10-2026',
    estado: 'Finalizado',
    participantes: '33',
    descripcion: 'Programa virtual sincrónico del IDISS sobre la Ley 27.802 de Modernización Laboral, analizando regímenes RIFL, PER, RIMI, Fondo de Asistencia Laboral y su impacto previsional.',
    ruta: '/ficha/CRCS/CRCS26-3593-1793725476483',
  },
  {
    codigo: '1.2.2.1.A.1',
    oe: 'OE.1',
    tipo: 'Formación',
    subtipo: 'Taller',
    titulo: 'Observatorio IERIC-OISS "Nuevos paradigmas y normativas en riesgos del trabajo e innovación"',
    contraparte: 'Observatorio de la Industria de la Construcción (IERIC)',
    formato: 'Presencial',
    lugar: 'Buenos Aires, Argentina',
    fechas: '29-04-2026',
    estado: 'Finalizado',
    participantes: '82',
    descripcion: 'Jornada técnica IERIC-OISS sobre normativa de seguridad en construcción, abordando estrés térmico, protocolos preventivos, inteligencia artificial, sensores IoT y la IV Estrategia Iberoamericana de SST.',
    ruta: '/ficha/CRCS/CRCS26-1DB3-1789482324317',
  },
  {
    codigo: '1.2.2.1.A.2',
    oe: 'OE.1',
    tipo: 'Formación',
    subtipo: 'Taller',
    titulo: 'Jornada de aplicación normativa de riesgos del trabajo en la industria de la construcción',
    contraparte: 'Observatorio IERIC, SRT y UOCRA',
    formato: 'Presencial',
    lugar: 'Buenos Aires, Argentina',
    fechas: '18-11-2026',
    estado: 'Finalizado',
    participantes: '82',
    descripcion: 'Encuentro tripartito IERIC-OISS, SRT y UOCRA sobre actualización regulatoria de elementos de protección personal, trazabilidad con códigos QR, normas IRAM y tecnologías digitales preventivas.',
    ruta: '/ficha/CRCS/CRCS26-C0F5-1795463705771',
  },
  {
    codigo: '1.2.2.1.B.1',
    oe: 'OE.1',
    tipo: 'Asesoramiento',
    subtipo: 'Informe',
    titulo: 'Proyecto "Fortalecimiento Comunicación Institucional"',
    contraparte: 'Superintendencia de Riesgos del Trabajo (SRT)',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-03-2026 al 30-06-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Asistencia a la SRT para fortalecer su comunicación pública mediante producción federal de contenidos, modernización web en Azure y benchmarking internacional de treinta y un organismos.',
    ruta: '/ficha/CRCS/CRCS26-998D-1789997512643',
  },
  {
    codigo: '1.2.2.1.B.2',
    oe: 'OE.1',
    tipo: 'Asesoramiento',
    subtipo: 'Informe',
    titulo: 'Proyecto sobre "Consolidación y Simplificación del Marco Normativo de la SRT"',
    contraparte: 'Superintendencia de Riesgos del Trabajo (SRT)',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-03-2026 al 30-09-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Relevamiento y depuración normativa del Sistema de Riesgos del Trabajo desde 1996, consolidando treinta y siete propuestas legislativas y logrando ciento nueve derogaciones mediante resolución oficial.',
    ruta: '/ficha/CRCS/CRCS26-1E45-1789999252628',
  },
  {
    codigo: '1.2.2.1.B.3',
    oe: 'OE.1',
    tipo: 'Asesoramiento',
    subtipo: 'Informe',
    titulo: 'Proyecto "Estudio para la incorporación efectiva de nuevos colectivos"',
    contraparte: 'Superintendencia de Riesgos del Trabajo (SRT)',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-03-2026 al 30-09-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Estudio técnico-legal para extender la cobertura de riesgos laborales a monotributistas, autónomos y trabajadores de plataformas digitales mediante afiliación gradual y actualización de protocolos.',
    ruta: '/ficha/CRCS/CRCS26-99C2-1790001306263',
  },
  {
    codigo: '1.2.2.1.B.4',
    oe: 'OE.1',
    tipo: 'Asesoramiento',
    subtipo: 'Informe',
    titulo: 'Proyecto "Rediseño y Mejoras de los Procesos en las Comisiones Médicas"',
    contraparte: 'Superintendencia de Riesgos del Trabajo (SRT)',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-03-2026 al 30-06-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Rediseño ágil del Módulo de Gestión de Salud Mental en la SRT, reemplazando sistemas obsoletos e integrándolo al Sistema de Prestadores y agendas de evaluadores.',
    ruta: '/ficha/CRCS/CRCS26-577A-1790002546423',
  },
  {
    codigo: '1.2.2.1.B.5',
    oe: 'OE.1',
    tipo: 'Asesoramiento',
    subtipo: 'Informe',
    titulo: 'Proyecto "Sostenibilidad Actuarial del Sistema"',
    contraparte: 'Superintendencia de Riesgos del Trabajo (SRT)',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-03-2026 al 30-09-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Análisis financiero y actuarial del Fondo de Garantía y solvencia de ART, proyectando egresos y litigiosidad en dieciséis jurisdicciones y confirmando sostenibilidad sin alertas críticas.',
    ruta: '/ficha/CRCS/CRCS26-B2C5-1790003189534',
  },
  {
    codigo: '1.2.2.1.B.6',
    oe: 'OE.1',
    tipo: 'Asesoramiento',
    subtipo: 'Informe',
    titulo: 'Proyecto "Programa de Gestión Dinámica"',
    contraparte: 'Superintendencia de Riesgos del Trabajo (SRT)',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-03-2026 al 30-09-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Fortalecimiento de la gestión preventiva interna de la SRT mediante actualización de autoprotección, simulacros en CABA, capacitaciones en ergonomía y fiscalización edilicia en Comisiones Médicas.',
    ruta: '/ficha/CRCS/CRCS26-1074-1790003937543',
  },
  {
    codigo: '1.2.2.1.B.7',
    oe: 'OE.1',
    tipo: 'Asesoramiento',
    subtipo: 'Informe',
    titulo: 'Proyecto "Análisis Integral y Modelización"',
    contraparte: 'Superintendencia de Riesgos del Trabajo (SRT)',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-03-2026 al 30-09-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Modelización de esquemas de actualización indemnizatoria frente a la inflación y litigiosidad, evaluando índices como RIPTE e IPC para preservar neutralidad real y sostenibilidad sistémica.',
    ruta: '/ficha/CRCS/CRCS26-72B4-1790005308685',
  },
  {
    codigo: '1.2.2.1.B.8',
    oe: 'OE.1',
    tipo: 'Asesoramiento',
    subtipo: 'Informe',
    titulo: 'Proyecto "Evolución de la Economía Global y Local"',
    contraparte: 'Superintendencia de Riesgos del Trabajo (SRT)',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-03-2026 al 30-06-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Diagnóstico macroeconómico y laboral del sistema de riesgos del trabajo argentino, proponiendo prevención basada en datos, fiscalización inteligente y monitoreo de solvencia tras comparar experiencias internacionales.',
    ruta: '/ficha/CRCS/CRCS26-EF48-1790269596964',
  },
  {
    codigo: '1.2.2.1.B.9',
    oe: 'OE.1',
    tipo: 'Asesoramiento',
    subtipo: 'Informe',
    titulo: 'Proyecto "Caracterización de la Judicialidad"',
    contraparte: 'Superintendencia de Riesgos del Trabajo (SRT)',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-03-2026 al 30-09-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Análisis de la litigiosidad laboral entre 2017 y 2025 bajo la Ley 27.348, identificando aumento de rechazos en enfermedades profesionales y disparidades territoriales médico-judiciales.',
    ruta: '/ficha/CRCS/CRCS26-C5BA-1790006631856',
  },
  {
    codigo: '1.2.2.1.B.10',
    oe: 'OE.1',
    tipo: 'Asesoramiento',
    subtipo: 'Informe',
    titulo: 'Proyecto "Capacitación Interna y Formación de Agentes Externos"',
    contraparte: 'Superintendencia de Riesgos del Trabajo (SRT)',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-03-2026 al 30-09-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Diagnóstico y plan de mejora para la capacitación interna y externa de la SRT, proponiendo estandarización pedagógica, tutoriales interactivos y omnicanalidad digital preventiva.',
    ruta: '/ficha/CRCS/CRCS26-D5E9-1790007451070',
  },
  {
    codigo: '1.2.2.1.B.11',
    oe: 'OE.1',
    tipo: 'Asesoramiento',
    subtipo: 'Informe',
    titulo: 'Proyecto "Análisis de la Gestión Previsional en Comisiones Médicas"',
    contraparte: 'Superintendencia de Riesgos del Trabajo (SRT)',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-03-2026 al 30-09-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Propuesta de modernización para determinar incapacidades previsionales coordinando ANSES y SRT, recomendando reformas a la Ley 24.241, interoperabilidad normativa y actualización del Baremo Previsional.',
    ruta: '/ficha/CRCS/CRCS26-DF6B-1790008343726',
  },
  {
    codigo: '1.2.2.1.B.12',
    oe: 'OE.1',
    tipo: 'Asesoramiento',
    subtipo: 'Informe',
    titulo: 'Proyecto "Lineamientos para el Desarrollo de Indicadores y Sistemas de Alertas"',
    contraparte: 'Superintendencia de Riesgos del Trabajo (SRT)',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-03-2026 al 30-06-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Diseño metodológico y técnico de indicadores y alertas tempranas en Power BI para supervisar desvíos de las ART en contingencias rechazadas, incapacidades y litigiosidad.',
    ruta: '/ficha/CRCS/CRCS26-1AB5-1790009051817',
  },
  {
    codigo: '1.2.2.1.B.13',
    oe: 'OE.1',
    tipo: 'Producto',
    subtipo: 'Estudio',
    titulo: 'Proyecto "Estudio para la Formulación de Reformas Ley 27.348"',
    contraparte: 'Superintendencia de Riesgos del Trabajo (SRT)',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-03-2026 al 30-10-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Estudio econométrico y clínico para reformas de segunda generación a la Ley 27.348, proponiendo autoseguro, modernización de comisiones médicas y mecanismos contra la litigiosidad espuria.',
    ruta: '/ficha/CRCS/CRCS26-8664-1790010006774',
  },
  {
    codigo: '1.2.2.1.B.14',
    oe: 'OE.1',
    tipo: 'Asesoramiento',
    subtipo: 'Informe',
    titulo: 'Proyecto "Asesoramiento en Prevención 4.0"',
    contraparte: 'Superintendencia de Riesgos del Trabajo (SRT)',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-03-2026 al 30-10-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Implementación del Ecosistema Prevención 4.0 en la SRT mediante pilotos sectoriales con tecnologías digitales, regulaciones de privacidad y trazabilidad, banco audiovisual y estudios normativos comparados.',
    ruta: '/ficha/CRCS/CRCS26-A59B-1790010304314',
  },
  {
    codigo: '1.2.2.1.B.15',
    oe: 'OE.1',
    tipo: 'Asesoramiento',
    subtipo: 'Informe',
    titulo: 'Proyecto "Red Argentina para la Innovación y la Prevención (RAIP)"',
    contraparte: 'Superintendencia de Riesgos del Trabajo (SRT)',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-03-2026 al 30-10-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Consolidación de la red RAIP integrando tecnologías de Prevención 4.0 mediante diálogo social tripartito, articulación universitaria, encuentros federales y proyección internacional en Barcelona.',
    ruta: '/ficha/CRCS/CRCS26-82BC-1790010994169',
  },
  {
    codigo: '1.2.2.1.B.16',
    oe: 'OE.1',
    tipo: 'Asesoramiento',
    subtipo: 'Informe',
    titulo: 'Proyecto "Eficiencia Operativa y Escalabilidad Tecnológica"',
    contraparte: 'Superintendencia de Riesgos del Trabajo (SRT)',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-03-2026 al 30-10-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Modernización tecnológica de la SRT mediante automatización de boletines estadísticos, avances en el proyecto FODEP, auditoría de infraestructura SQL y sanitización de datos institucionales.',
    ruta: '/ficha/CRCS/CRCS26-86CA-1790011467667',
  },
  {
    codigo: '1.2.2.1.B.17',
    oe: 'OE.1',
    tipo: 'Asesoramiento',
    subtipo: 'Informe',
    titulo: 'Proyecto "Estrategia Integral de Comunicación Institucional y Gestión de Agenda Pública"',
    contraparte: 'Superintendencia de Riesgos del Trabajo (SRT)',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-03-2026 al 30-06-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Fortalecimiento de la comunicación digital de la SRT mediante monitoreo de redes, optimización de canales y campañas estratégicas sobre peritos laborales y actualización del Baremo.',
    ruta: '/ficha/CRCS/CRCS26-D5DA-1790012030619',
  },
  {
    codigo: '1.2.2.1.B.18',
    oe: 'OE.1',
    tipo: 'Asesoramiento',
    subtipo: 'Informe',
    titulo: 'Proyecto "Capacitación sobre Enfermedades Profesionales y Nexo Causal"',
    contraparte: 'Superintendencia de Riesgos del Trabajo (SRT)',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-03-2026 al 30-06-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Diseño de dos propuestas formativas OISS-SRT sobre enfermedades profesionales y vigilancia epidemiológica, combinando módulos breves temáticos y capacitación continua participativa para equipos de salud ocupacional.',
    ruta: '/ficha/CRCS/CRCS26-8E65-1790012558201',
  },
  {
    codigo: '1.2.2.1.B.19',
    oe: 'OE.1',
    tipo: 'Producto',
    subtipo: 'Protocolo',
    titulo: 'Proyecto "Implementación del Programa Compliance Antifraude"',
    contraparte: 'Superintendencia de Riesgos del Trabajo (SRT)',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-03-2026 al 30-09-2026',
    estado: 'Finalizado',
    participantes: '39',
    descripcion: 'Implementación participativa del programa compliance antifraude en la SRT bajo normas ISO 37001/37301, generando mapa de riesgos, capacitación modular, canal de denuncias y gobernanza.',
    ruta: '/ficha/CRCS/CRCS26-99D2-1790013584321',
  },
  {
    codigo: '1.2.2.1.B.24',
    oe: 'OE.1',
    tipo: 'Producto',
    subtipo: 'Protocolo',
    titulo: 'Proyecto "Implementación Sistema de Agendas en la GACM"',
    contraparte: 'Superintendencia de Riesgos del Trabajo (SRT)',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-07-2026 al 30-09-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Modernización de agendas médicas de la SRT en Azure DevOps, completando treinta y tres módulos validados integrados con ANSES y demanda espontánea en Comisiones Médicas.',
    ruta: '/ficha/CRCS/CRCS26-9754-1790014163574',
  },
  {
    codigo: '1.2.2.1.C.1',
    oe: 'OE.1',
    tipo: 'Producto',
    subtipo: 'Informe',
    titulo: 'Informe 1: Oportunidades en Transición Justa, Economía Circular y Financiamiento Internacional (Conv OISS-CEAMSE)',
    contraparte: 'CEAMSE',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-09-2025 al 31-03-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Análisis de transición justa, bioenergía y economía circular para CEAMSE en el AMBA, recomendando tecnologías con inteligencia artificial, captura de biogás y financiamiento internacional sostenible.',
    ruta: '/ficha/CRCS/CRCS26-D284-1789660969054',
  },
  {
    codigo: '1.2.2.1.C.2',
    oe: 'OE.1',
    tipo: 'Producto',
    subtipo: 'Informe',
    titulo: 'Informe 2: Mapa Productivo del AMBA, Contexto Socio-Laboral y Negociación Colectiva (Conv OISS-CEAMSE)',
    contraparte: 'CEAMSE',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-09-2025 al 31-03-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Diagnóstico socio-laboral del AMBA para CEAMSE, identificando oportunidades de formalización en economía circular y proponiendo cláusulas ambientales operativas, delegados ambientales y prevención climática.',
    ruta: '/ficha/CRCS/CRCS26-2E6E-1789661035305',
  },
  {
    codigo: '1.2.2.1.C.3',
    oe: 'OE.1',
    tipo: 'Producto',
    subtipo: 'Informe',
    titulo: 'Informe 3: Diagnóstico de Seguridad y Salud en el Trabajo en la Gestión de Residuos (Conv OISS-CEAMSE)',
    contraparte: 'CEAMSE',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-09-2025 al 31-03-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Evaluación de riesgos biológicos, químicos e industriales en la gestión de residuos de CEAMSE, recomendando protocolos LOTO, sensórica digital e inteligencia artificial alineados con Vision Zero.',
    ruta: '/ficha/CRCS/CRCS26-1B90-1789661157096',
  },
  {
    codigo: '1.2.2.1.C.4',
    oe: 'OE.1',
    tipo: 'Producto',
    subtipo: 'Informe',
    titulo: 'Informe 4: Aplicación del Convenio 190 de la OIT y la Dimensión Social ESG (Conv OISS-CEAMSE)',
    contraparte: 'CEAMSE',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-09-2025 al 31-03-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Evaluación de la dimensión social ESG en CEAMSE aplicando el Convenio 190 de la OIT, protegiendo a recicladoras y capacitando mandos sobre violencia laboral y tecno-acoso.',
    ruta: '/ficha/CRCS/CRCS26-579A-1789661218384',
  },
  {
    codigo: '1.2.2.1.D',
    oe: 'OE.1',
    tipo: 'Evento',
    subtipo: 'Foro',
    titulo: 'Participación Director Regional en el foro iberoamericano de seguridad laboral PREVENCIA 2026',
    contraparte: 'Secretaría General OISS',
    formato: 'Presencial',
    lugar: 'Barcelona, España',
    fechas: '15-06-2026',
    estado: 'Finalizado',
    participantes: 'Director Regional CR Cono Sur',
    descripcion: 'Participación activa del Director Regional del Cono Sur en el XV Congreso Iberoamericano PREVENCIA 2026 en Barcelona, definiendo políticas regionales de entornos laborales seguros.',
    ruta: '/ficha/CRCS/CRCS26-6774-1789487272191',
  },
  {
    codigo: '1.2.2.1.E',
    oe: 'OE.1',
    tipo: 'Evento',
    subtipo: 'Conversatorio',
    titulo: 'Conversatorio "El Futuro del Trabajo: Inteligencia Artificial, Reforma Laboral y Seguridad Social"',
    contraparte: 'Asociación Civil Gobierno Abierto',
    formato: 'Híbrida (retransmisión en directo)',
    lugar: 'Buenos Aires, Argentina',
    fechas: '23-07-2026',
    estado: 'Finalizado',
    participantes: '62',
    descripcion: 'Conversatorio híbrido OISS-Gobierno Abierto sobre inteligencia artificial, reforma laboral y sostenibilidad previsional, debatiendo reconversión de competencias, gobernanza de datos, límites éticos y apoyo a PyMEs.',
    ruta: '/ficha/CRCS/CRCS26-79B9-1789488856753',
  },
  {
    codigo: '3.1.1.1.A.1',
    oe: 'OE.3',
    tipo: 'Formación',
    subtipo: 'Curso',
    titulo: 'Capacitación en técnicas para la redacción de informes',
    contraparte: 'Caja de Retiros, Jubilaciones y Pensiones de la Policía Federal (CRJPPF)',
    formato: 'Virtual asincrónica',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-03-2026 al 30-06-2026',
    estado: 'Finalizado',
    participantes: '238',
    descripcion: 'Curso virtual tutorado de treinta y dos horas para personal técnico de la CRJPPF, fortaleciendo la claridad, estructura, coherencia y normativa en informes administrativos.',
    ruta: '/ficha/CRCS/CRCS26-81B3-1790016114184',
  },
  {
    codigo: '3.1.1.1.B.1',
    oe: 'OE.3',
    tipo: 'Asesoramiento',
    subtipo: 'Informe',
    titulo: 'Informe sobre el documento "Marco Teórico, Tipología y Regímenes Especiales en Argentina e Iberoamérica"',
    contraparte: 'ANSES',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-02-2026 al 28-02-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Informe técnico para ANSES que clasifica regímenes previsionales argentinos frente a siete países iberoamericanos, recomendando criterios objetivos de legitimidad, convergencia gradual y financiamiento específico.',
    ruta: '/ficha/CRCS/CRCS26-3FB2-1790772114674',
  },
  {
    codigo: '3.1.1.1.B.2',
    oe: 'OE.3',
    tipo: 'Asesoramiento',
    subtipo: 'Informe',
    titulo: 'Informe sobre regímenes especiales y diferenciales en los países iberoamericanos comparables',
    contraparte: 'ANSES',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-03-2026 al 30-06-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Análisis comparativo para ANSES de regímenes previsionales especiales y diferenciales por colectivos laborales, concluyendo la necesidad de un piso común de derechos y financiamiento explícito.',
    ruta: '/ficha/CRCS/CRCS26-8A63-1790776717112',
  },
  {
    codigo: '3.1.1.1.B.3',
    oe: 'OE.3',
    tipo: 'Asesoramiento',
    subtipo: 'Informe',
    titulo: 'Regímenes Especiales en los países europeos del espacio Iberoamericano (España, Portugal Y Andorra) y diagnóstico integrado, buenas prácticas y recomendaciones de política para Argentina',
    contraparte: 'ANSES',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-09-2026 al 31-10-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Estudio comparado de regímenes previsionales especiales en España, Portugal y Andorra para ANSES, proponiendo transiciones graduales, financiamiento explícito y mejores registros actuariales en Argentina.',
    ruta: '/ficha/CRCS/CRCS26-C3A0-1796149150692',
  },
  {
    codigo: '3.1.1.1.C.1',
    oe: 'OE.3',
    tipo: 'Asesoramiento',
    subtipo: 'Otros',
    titulo: 'Estudio Desarrollo Productivo, Envejecimiento Poblacional y Mercado Laboral en América Latina y el Caribe',
    contraparte: 'Municipalidad de Córdoba',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-02-2026 al 30-03-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Estudio sobre envejecimiento poblacional y productividad laboral con foco en Córdoba, proponiendo posicionarla como hub de capital humano, clúster de economía plateada e innovación tecnológica.',
    ruta: '/ficha/CRCS/CRCS26-7AE9-1796214549881',
  },
  {
    codigo: '3.1.1.1.C.2',
    oe: 'OE.3',
    tipo: 'Asesoramiento',
    subtipo: 'Otros',
    titulo: 'Informe "Mecanismos concretos para amplificar el empleo verde"',
    contraparte: 'Municipalidad de Córdoba',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-02-2026 al 30-03-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Propuesta de quince ejes para impulsar el empleo verde y la economía circular en Córdoba mediante compras públicas sostenibles, inclusión de recuperadores y competencias verdes.',
    ruta: '/ficha/CRCS/CRCS26-CFDA-1796215030330',
  },
  {
    codigo: '3.1.1.1.C.3',
    oe: 'OE.3',
    tipo: 'Asesoramiento',
    subtipo: 'Informe',
    titulo: 'Informe "Riesgos del trabajo específicos del transporte y la recolección de residuos sólidos urbanos"',
    contraparte: 'Municipalidad de Córdoba',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-03-2026 al 20-04-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Informe preventivo sobre seguridad vial y riesgos biológicos en transporte y recolección de residuos en Córdoba, articulando planificación urbana, vigilancia sanitaria y tecnologías supervisadas.',
    ruta: '/ficha/CRCS/CRCS26-0812-1796215431327',
  },
  {
    codigo: '3.1.1.1.C.4',
    oe: 'OE.3',
    tipo: 'Asesoramiento',
    subtipo: 'Estudio',
    titulo: 'Estudio "Economía del cuidado, implicaciones para el distrito córdoba con avanzado envejecimiento"',
    contraparte: 'Municipalidad de Córdoba',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-05-2026 al 28-05-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Análisis de la economía del cuidado ante el envejecimiento en Córdoba, proponiendo una política municipal multinivel con hábitat accesible, profesionalización y formalización laboral de cuidadoras.',
    ruta: '/ficha/CRCS/CRCS26-4979-1796215872155',
  },
  {
    codigo: '3.1.1.1.C.5',
    oe: 'OE.3',
    tipo: 'Asesoramiento',
    subtipo: 'Informe',
    titulo: 'Informe "Empleo independiente, formalización, capacitación de trabajadores a la luz de las reformas nacionales"',
    contraparte: 'Municipalidad de Córdoba',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '20-05-2026 al 18-06-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Diagnóstico del trabajo independiente en Córdoba, recomendando un observatorio laboral, ventanilla única, capacitaciones segmentadas y pilotos cooperativos para ampliar su protección social.',
    ruta: '/ficha/CRCS/CRCS26-E48E-1796216154001',
  },
  {
    codigo: '3.1.1.1.C.6',
    oe: 'OE.3',
    tipo: 'Asesoramiento',
    subtipo: 'Informe',
    titulo: 'Informe "Convenio 192 OIT, su posible impacto en la Ciudad de Córdoba"',
    contraparte: 'Municipalidad de Córdoba',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-07-2026 al 30-07-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Evaluación del impacto del Convenio 192 de la OIT en Córdoba, promoviendo seguridad laboral en la economía circular, formalización protegida de recuperadores y vigilancia sanitaria.',
    ruta: '/ficha/CRCS/CRCS26-D021-1796216738678',
  },
  {
    codigo: '3.1.1.1.C.7',
    oe: 'OE.3',
    tipo: 'Asesoramiento',
    subtipo: 'Otros',
    titulo: 'Estudio "Convenio 190 OIT - Fallos Jurisprudenciales"',
    contraparte: 'Municipalidad de Córdoba',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-08-2026 al 30-08-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Estudio jurisprudencial sobre el Convenio 190 de la OIT para la Municipalidad de Córdoba, proponiendo protocolos contra violencia y acoso, desconexión digital y prevención psicosocial.',
    ruta: '/ficha/CRCS/CRCS26-ED9D-1796218167701',
  },
  {
    codigo: '3.1.1.1.C.8',
    oe: 'OE.3',
    tipo: 'Asesoramiento',
    subtipo: 'Informe',
    titulo: 'Informe "Alternativas para medidas de gobierno dirigidas al empleo, salud y riesgos del trabajo en la población joven"',
    contraparte: 'Municipalidad de Córdoba',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '23-08-2026 al 20-09-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Propuestas de políticas juveniles de empleo, salud mental y prevención laboral en Córdoba, articulando universidades, sector productivo, emprendimientos juveniles y formación en economía del cuidado.',
    ruta: '/ficha/CRCS/CRCS26-614A-1796219414853',
  },
  {
    codigo: '3.1.1.1.C.9',
    oe: 'OE.3',
    tipo: 'Asesoramiento',
    subtipo: 'Informe',
    titulo: 'Informe "Economía plateada y sus oportunidades para Córdoba"',
    contraparte: 'Municipalidad de Córdoba',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-10-2026 al 23-10-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Análisis de la economía plateada como motor productivo e inclusivo en Córdoba, proponiendo una estrategia metropolitana articulada entre universidades, empresas y gobierno local.',
    ruta: '/ficha/CRCS/CRCS26-9BBA-1796219947678',
  },
  {
    codigo: '3.1.1.1.E',
    oe: 'OE.3',
    tipo: 'Evento',
    subtipo: 'Conversatorio',
    titulo: 'Conversatorio sobre Desafíos y Sostenibilidad en Salud, Riesgos Laborales y Seguridad Social',
    contraparte: 'CR Cono Sur',
    formato: 'Presencial',
    lugar: 'Buenos Aires, Argentina',
    fechas: '23-04-2026',
    estado: 'Finalizado',
    participantes: '59',
    descripcion: 'Conversatorio presencial con expertos sobre sostenibilidad sanitaria, judicialización laboral y envejecimiento previsional, reafirmando el rol técnico de la OISS ante cambios demográficos y tecnológicos.',
    ruta: '/ficha/CRCS/CRCS26-A25E-1789481215928',
  },
  {
    codigo: '3.1.1.1.F',
    oe: 'OE.3',
    tipo: 'Formación',
    subtipo: 'Taller',
    titulo: 'Participación del Director Regional en el Taller de Implementación del Protocolo Iberoamericano para la Buena Gestión en la Seguridad Social',
    contraparte: 'Secretaría General OISS',
    formato: 'Presencial',
    lugar: 'Madrid, España',
    fechas: '29-06-2026 al 30-06-2026',
    estado: 'Finalizado',
    participantes: 'Director Regional CR Cono Sur',
    descripcion: 'Participación del Director Regional del Cono Sur en taller técnico en Madrid sobre gestión transparente en seguridad social, preparatorio del Encuentro Iberoamericano de Avilés.',
    ruta: '/ficha/CRCS/CRCS26-CBEB-1789488136023',
  },
  {
    codigo: '3.1.1.1.G',
    oe: 'OE.3',
    tipo: 'Evento',
    subtipo: 'Reunión',
    titulo: 'Reunión Virtual de Trabajo: Avances, Innovación y Perspectivas para el Fortalecimiento de la Protección Social en el Cono Sur',
    contraparte: 'CR Cono Sur',
    formato: 'Virtual sincrónica',
    lugar: 'Buenos Aires, Argentina',
    fechas: '04-08-2026',
    estado: 'Finalizado',
    participantes: '15',
    descripcion: 'Reunión virtual con representantes de Argentina, Paraguay, Uruguay y Chile sobre diversificación previsional, compras conjuntas de medicamentos, indicadores demográficos y regulación de inteligencia artificial.',
    ruta: '/ficha/CRCS/CRCS26-6D89-1789490219307',
  },
  {
    codigo: '3.1.2.1.A.1',
    oe: 'OE.3',
    tipo: 'Producto',
    subtipo: 'Informe',
    titulo: 'Informe sobre el Impacto Normativo de la Ley 27.802 y Transferencia del Fuero Laboral a la Ciudad Autónoma de Buenos Aires',
    contraparte: 'Gobierno de la Ciudad Autónoma de Buenos Aires (GCBA)',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-04-2026 al 01-05-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Primer informe OISS-GCBA sobre la Ley 27.802 y traspaso del fuero laboral porteño, proponiendo fortalecer el CLAP, crear un Cuerpo Médico Forense y evitar colapsos.',
    ruta: '/ficha/CRCS/CRCS26-A7EB-1790703925060',
  },
  {
    codigo: '3.1.2.1.A.2',
    oe: 'OE.3',
    tipo: 'Producto',
    subtipo: 'Informe',
    titulo: 'Análisis de la Litigiosidad Laboral y Sistema Integrado de Información para la Ciudad de Buenos Aires',
    contraparte: 'Gobierno de la Ciudad Autónoma de Buenos Aires (GCBA)',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-05-2026 al 01-06-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Segundo informe para el GCBA proponiendo un Sistema Integrado de Información Judicial y Laboral interoperable con alertas tempranas para desjudicializar conflictos en la justicia porteña.',
    ruta: '/ficha/CRCS/CRCS26-9B1F-1790704195897',
  },
  {
    codigo: '3.1.2.1.A.3',
    oe: 'OE.3',
    tipo: 'Producto',
    subtipo: 'Informe',
    titulo: 'Buenas Prácticas Internacionales y Sistemas Comparados de Información para la Justicia Laboral Porteña',
    contraparte: 'Gobierno de la Ciudad Autónoma de Buenos Aires (GCBA)',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-06-2026 al 01-07-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Tercer informe comparado para el Ministerio de Justicia porteño, recomendando crear un Observatorio de Conflictividad Laboral, datos interoperables y baremos unificados para el Cuerpo Médico Forense.',
    ruta: '/ficha/CRCS/CRCS26-4557-1790704366764',
  },
  {
    codigo: '3.1.2.1.A.4',
    oe: 'OE.3',
    tipo: 'Producto',
    subtipo: 'Informe',
    titulo: 'Libro de Recomendaciones para la Justicia Laboral de la Ciudad Autónoma de Buenos Aires',
    contraparte: 'Gobierno de la Ciudad Autónoma de Buenos Aires (GCBA)',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-07-2026 al 01-09-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Síntesis modular de recomendaciones validadas por expertos para transferir la competencia laboral a CABA, fortaleciendo inspección laboral, comisiones médicas jurisdiccionales e interoperabilidad institucional.',
    ruta: '/ficha/CRCS/CRCS26-28AA-1790704684392',
  },
  {
    codigo: '3.1.2.1.A.5',
    oe: 'OE.3',
    tipo: 'Producto',
    subtipo: 'Informe',
    titulo: 'Informe sobre Trabajo en Plataformas, Protección Social e Innovación Regulatoria en la Ciudad de Buenos Aires (Adenda)',
    contraparte: 'Gobierno de la Ciudad Autónoma de Buenos Aires (GCBA)',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-08-2026 al 01-09-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Adenda para el GCBA analizando trabajadores de plataformas bajo la Ley 27.802, proponiendo registro territorial, microseguros, fondos por siniestralidad vial y dimensionamiento de juzgados porteños.',
    ruta: '/ficha/CRCS/CRCS26-62DC-1790705248190',
  },
  {
    codigo: '3.1.2.1.B',
    oe: 'OE.3',
    tipo: 'Comunicación',
    subtipo: 'Redes Sociales',
    titulo: 'Participación del Director Regional en streaming "El Seguro y la Prevención Digital"',
    contraparte: 'Foro para el Desarrollo de las Ciencias',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '03-11-2026',
    estado: 'Finalizado',
    participantes: 'Director Regional CR Cono Sur',
    descripcion: 'Participación del Director Regional en programa digital analizando brecha digital en adultos mayores, protección para trabajadores independientes y soluciones ante la judicialización en salud.',
    ruta: '/ficha/CRCS/CRCS26-46C5-1795448272607',
  },
  {
    codigo: '3.1.3.1.B',
    oe: 'OE.3',
    tipo: 'Producto',
    subtipo: 'Otros',
    titulo: 'Desarrollo aplicación web para la Ponderación del Grado de Incapacidad Laboral (SRT) (EXTENSIÓN ADMINISTRATIVA)',
    contraparte: 'Superintendencia de Riesgos del Trabajo (SRT)',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-07-2025 al 31-05-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Desarrollo de aplicación web con inteligencia artificial en Microsoft Azure para estandarizar la ponderación del grado de incapacidad laboral en sistemas de la SRT.',
    ruta: '/ficha/CRCS/CRCS25-5F47-1755287038102',
  },
  {
    codigo: '3.1.3.1.C',
    oe: 'OE.3',
    tipo: 'Evento',
    subtipo: 'Jornada',
    titulo: 'Jornada "El presente y el futuro de la modernización en los sistemas de riesgos del trabajo"',
    contraparte: 'Superintendencia de Riesgos del Trabajo (SRT)',
    formato: 'Presencial',
    lugar: 'Buenos Aires, Argentina',
    fechas: '19-05-2026',
    estado: 'Finalizado',
    participantes: '89',
    descripcion: 'Jornada OISS-SRT sobre diálogo social tripartito, modernización del sistema de riesgos del trabajo y Ecosistema Prevención 4.0 para consolidar una cultura preventiva federal.',
    ruta: '/ficha/CRCS/CRCS26-E8F9-1789485048892',
  },
  {
    codigo: '3.1.3.1.D',
    oe: 'OE.3',
    tipo: 'Asesoramiento',
    subtipo: 'Asistencia técnica',
    titulo: 'Estrategia de Maduración, Integración y Escalamiento de IA (Convenio OISS-SRT)',
    contraparte: 'Superintendencia de Riesgos del Trabajo (SRT)',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '08-07-2026 al 31-12-2026',
    estado: 'Finalizado',
    participantes: 'Equipo Técnico OISS',
    descripcion: 'Estrategia OISS-SRT para escalar soluciones de inteligencia artificial en Comisiones Médicas, evolucionando la valoración del daño, trámites inteligentes y ciberseguridad de datos médicos sensibles.',
    ruta: '/ficha/CRCS/CRCS26-0BDB-1789667172832',
  },
  {
    codigo: '3.1.3.1.E',
    oe: 'OE.3',
    tipo: 'Evento',
    subtipo: 'Conversatorio',
    titulo: 'Conversatorio "El futuro del trabajo en la era de la IA: Empleo, formación y protección social a lo largo de la vida"',
    contraparte: 'Asociación Civil Gobierno Abierto',
    formato: 'Híbrida (retransmisión en directo)',
    lugar: 'Buenos Aires, Argentina',
    fechas: '19-11-2026',
    estado: 'Finalizado',
    participantes: '25',
    descripcion: 'Conversatorio híbrido OISS-Gobierno Abierto sobre inteligencia artificial y empleo, analizando reconversión profesional, primer empleo y políticas públicas centradas en el ser humano hacia 2027.',
    ruta: '/ficha/CRCS/CRCS26-C2A9-1795465167279',
  },
  {
    codigo: '3.1.5.1.A',
    oe: 'OE.3',
    tipo: 'Formación',
    subtipo: 'Diplomado',
    titulo: 'Diplomatura en Seguridad Social y Protección Social (OISS - UNAB)',
    contraparte: 'Universidad Nacional Guillermo Brown (UNAB)',
    formato: 'Virtual asincrónica',
    lugar: 'Buenos Aires, Argentina',
    fechas: '03-04-2026 al 10-12-2026',
    estado: 'Finalizado',
    participantes: 'N/A',
    descripcion: 'Diplomatura virtual de 240 horas organizada por UNAB y OISS para fortalecer capacidades técnicas en protección social, abordando fundamentos, sistemas comparados, cálculo actuarial y transformación digital.',
    ruta: '/ficha/CRCS/CRCS26-2737-1797518955909',
  },
  {
    codigo: '4.2.1.1.E',
    oe: 'OE.4',
    tipo: 'Evento',
    subtipo: 'Conversatorio',
    titulo: 'Charla abierta "IA y modernización de procesos en obras sociales"',
    contraparte: 'TicksAr y SOWTIC',
    formato: 'Presencial',
    lugar: 'Buenos Aires, Argentina',
    fechas: '03-11-2026',
    estado: 'Finalizado',
    participantes: '32',
    descripcion: 'Charla presencial organizada junto a TicksAr y SOWTIC sobre incorporación de inteligencia artificial y automatización para optimizar procesos y proteger datos en obras sociales.',
    ruta: '/ficha/CRCS/CRCS26-28AB-1793721029157',
  },
  {
    codigo: '4.2.1.1.F',
    oe: 'OE.4',
    tipo: 'Evento',
    subtipo: 'Encuentro',
    titulo: 'Encuentro Metropolitano de Salud Pública en la Facultad de Medicina de la UBA',
    contraparte: 'Facultad de Medicina - UBA',
    formato: 'Presencial',
    lugar: 'Buenos Aires, Argentina',
    fechas: '19-09-2026',
    estado: 'Finalizado',
    participantes: 'Director Regional CR Cono Sur',
    descripcion: 'Participación del Director Regional en la comisión de Coordinación Intersectorial del Encuentro Metropolitano de Salud Pública en la UBA, debatiendo articulación interjurisdiccional y cooperación iberoamericana.',
    ruta: '/ficha/CRCS/CRCS26-82A4-1797435495619',
  },
  {
    codigo: '4.2.2.1.A',
    oe: 'OE.4',
    tipo: 'Evento',
    subtipo: 'Conversatorio',
    titulo: 'Conversatorio "Seguros de salud prestacionales: Un nuevo desafío"',
    contraparte: 'CR Cono Sur',
    formato: 'Presencial',
    lugar: 'Buenos Aires, Argentina',
    fechas: '09-09-2026',
    estado: 'Finalizado',
    participantes: '92',
    descripcion: 'Jornada técnico-regulatoria con más de noventa profesionales sobre seguros de salud prestacionales, analizando aspectos legales y la ampliación del objeto asegurable mediante Resolución SSN 258/2026.',
    ruta: '/ficha/CRCS/CRCS26-CBC1-1789493977251',
  },
  {
    codigo: '4.2.4.1.A',
    oe: 'OE.4',
    tipo: 'Formación',
    subtipo: 'Curso',
    titulo: 'Curso "Obras Sociales: nociones básicas y mecanismos de gestión"',
    contraparte: 'Confederación Argentina de Trabajadores del Transporte (CATT)',
    formato: 'Híbrida (retransmisión en directo)',
    lugar: 'Buenos Aires, Argentina',
    fechas: '20-10-2026 al 03-12-2026',
    estado: 'Finalizado',
    participantes: '39',
    descripcion: 'Curso mixto OISS-CATT para trabajadores y cuadros sindicales sobre el aseguramiento en salud argentino, abarcando cuatro módulos: obras sociales y prepagas, PMO, financiamiento y gestión de reclamos.',
    ruta: '/ficha/CRCS/CRCS26-75ED-1797446534671',
  },
  {
    codigo: '4.2.4.1.B',
    oe: 'OE.4',
    tipo: 'Evento',
    subtipo: 'Jornada',
    titulo: 'Jornada de Salud Pública: "El PMO" y "El Fondo Solidario de Redistribución"',
    contraparte: 'Prosanity Consulting y USAL',
    formato: 'Presencial',
    lugar: 'Buenos Aires, Argentina',
    fechas: '11-12-2026',
    estado: 'Finalizado',
    participantes: 'Director Regional CR Cono Sur',
    descripcion: 'Participación del Director Regional en la jornada organizada por Prosanity Consulting en la USAL sobre el impacto económico del PMO 2026, reintegros, subsidios y equidad distributiva.',
    ruta: '/ficha/CRCS/CRCS26-F697-1797523531766',
  },
  {
    codigo: '5.1.1.1.A',
    oe: 'OE.5',
    tipo: 'Evento',
    subtipo: 'Conversatorio',
    titulo: 'Conversatorio Abierto: RIGI, Súper RIGI y el futuro del trabajo y la protección social en Argentina',
    contraparte: 'Asociación Civil Gobierno Abierto',
    formato: 'Híbrida (retransmisión en directo)',
    lugar: 'Buenos Aires, Argentina',
    fechas: '20-08-2026',
    estado: 'Finalizado',
    participantes: '77',
    descripcion: 'Conversatorio híbrido Gobierno Abierto-OISS sobre el impacto productivo y laboral del RIGI y Súper RIGI, vinculando inversiones con federalismo, empleo y protección social.',
    ruta: '/ficha/CRCS/CRCS26-A293-1789493206994',
  },
  {
    codigo: '5.1.2.1.A',
    oe: 'OE.5',
    tipo: 'Evento',
    subtipo: 'Jornada',
    titulo: 'Jornada Internacional Iberoamericana de Gerontoprevisión y Derechos de las Personas Mayores',
    contraparte: 'Coordinadora de Cajas Profesionales y Plataforma Mayor',
    formato: 'Presencial',
    lugar: 'Buenos Aires, Argentina',
    fechas: '25-11-2026',
    estado: 'Finalizado',
    participantes: '58',
    descripcion: 'Jornada internacional sobre envejecimiento, gerontoprevisión y perspectiva de género, culminando con la creación de la Comisión de Gerontoprevisión para articular setenta y nueve cajas profesionales.',
    ruta: '/ficha/CRCS/CRCS26-81ED-1795793117099',
  },
  {
    codigo: '5.1.3.1.E',
    oe: 'OE.5',
    tipo: 'Evento',
    subtipo: 'Jornada',
    titulo: 'Jornada "Hablemos de Autismo"',
    contraparte: 'UdeMM y Autismored',
    formato: 'Presencial',
    lugar: 'Buenos Aires, Argentina',
    fechas: '10-04-2026',
    estado: 'Finalizado',
    participantes: '28',
    descripcion: 'Jornada organizada por UdeMM, CIAPAT-OISS y Autismored sobre inclusión, acompañamiento, accesibilidad, inteligencia artificial y tecnologías de apoyo para personas con autismo.',
    ruta: '/ficha/CRCS/CRCS26-AB4E-1789477267117',
  },
  {
    codigo: '5.1.3.1.F',
    oe: 'OE.5',
    tipo: 'Formación',
    subtipo: 'Visita de estudio',
    titulo: 'Mateadas Inclusivas - CIAPAT',
    contraparte: 'Red Mateadas Inclusivas',
    formato: 'Presencial',
    lugar: 'Buenos Aires, Argentina',
    fechas: '11-04-2026',
    estado: 'Finalizado',
    participantes: '11',
    descripcion: 'Visita de la red autogestiva Mateadas Inclusivas al CIAPAT, recorriendo tecnologías de apoyo para autonomía personal e intercambiando experiencias sobre recreación e inclusión comunitaria.',
    ruta: '/ficha/CRCS/CRCS26-65DD-1789478749728',
  },
  {
    codigo: '5.1.3.1.G',
    oe: 'OE.5',
    tipo: 'Evento',
    subtipo: 'Jornada',
    titulo: 'Jornada "Abordaje moderno de la baja visión: Integrando Reptiplus 2 y telescopios biópticos"',
    contraparte: 'Tecnoayudas',
    formato: 'Presencial',
    lugar: 'Buenos Aires, Argentina',
    fechas: '21-05-2026',
    estado: 'Finalizado',
    participantes: '24',
    descripcion: 'Capacitación técnica organizada por Tecnoayudas y CIAPAT-OISS sobre soluciones ópticas como Reptiplus 2 y telescopios biópticos para potenciar la inclusión de personas con baja visión.',
    ruta: '/ficha/CRCS/CRCS26-F3BB-1789485770789',
  },
  {
    codigo: '5.1.3.1.H',
    oe: 'OE.5',
    tipo: 'Formación',
    subtipo: 'Taller',
    titulo: 'Taller interorganizacional - Violencias de género y discapacidad',
    contraparte: 'ELA y ACCESAR',
    formato: 'Presencial',
    lugar: 'Buenos Aires, Argentina',
    fechas: '04-06-2026 al 06-06-2026',
    estado: 'Finalizado',
    participantes: '22',
    descripcion: 'Taller interseccional coordinado por ELA, ACCESAR y CIAPAT-OISS con organizaciones sociales, sistematizando en una guía las barreras que enfrentan mujeres con discapacidad ante violencias.',
    ruta: '/ficha/CRCS/CRCS26-1A59-1789486269704',
  },
  {
    codigo: '5.1.3.1.I',
    oe: 'OE.5',
    tipo: 'Formación',
    subtipo: 'Curso',
    titulo: 'Curso Internacional "Las Personas Mayores en las Sociedades Contemporáneas" (en línea)',
    contraparte: 'ALGEC',
    formato: 'Virtual asincrónica',
    lugar: 'Buenos Aires, Argentina',
    fechas: '10-08-2026 al 10-10-2026',
    estado: 'Finalizado',
    participantes: '35',
    descripcion: 'Curso virtual internacional dirigido por ALGEC y OISS sobre derechos de personas mayores, envejecimiento, empoderamiento y Convención Interamericana, integrando tutorías e inteligencia artificial.',
    ruta: '/ficha/CRCS/CRCS26-E6C8-1792770986640',
  },
  {
    codigo: '5.1.3.1.J',
    oe: 'OE.5',
    tipo: 'Formación',
    subtipo: 'Curso',
    titulo: 'Curso "Las violencias invisibles: Herramientas para el trabajo institucional y comunitario con personas mayores" (en línea)',
    contraparte: 'ALGEC',
    formato: 'Virtual asincrónica',
    lugar: 'Buenos Aires, Argentina',
    fechas: '04-11-2026 al 02-12-2026',
    estado: 'Finalizado',
    participantes: '28',
    descripcion: 'Curso virtual conjunto OISS-ALGEC fundamentado en la CIPDHPM sobre prevención y abordaje de violencias por razones de género y edad en la vejez, derechos sexuales y salud integral.',
    ruta: '/ficha/CRCS/CRCS26-CF80-1797514560664',
  },
  {
    codigo: '5.2.1.1.E',
    oe: 'OE.5',
    tipo: 'Evento',
    subtipo: 'Encuentro',
    titulo: 'Expo Ortopédica 2026 - Participación del CIAPAT',
    contraparte: 'Expo Ortopédica 2026',
    formato: 'Presencial',
    lugar: 'Buenos Aires, Argentina',
    fechas: '05-08-2026 al 06-08-2026',
    estado: 'Finalizado',
    participantes: 'Equipo CIAPAT-AR',
    descripcion: 'Participación institucional del CIAPAT con stand propio en la Expo Ortopédica 2026, exhibiendo tecnologías asistivas, soluciones de rehabilitación y fortaleciendo la vinculación interinstitucional.',
    ruta: '/ficha/CRCS/CRCS26-D8F5-1789491089209',
  },
  {
    codigo: '5.2.1.1.F',
    oe: 'OE.5',
    tipo: 'Formación',
    subtipo: 'Visita de estudio',
    titulo: 'Visita al Centro de Exposición Permanente del CIAPAT - Universidad Nacional del San Martín',
    contraparte: 'Universidad Nacional de San Martín (UNSAM)',
    formato: 'Presencial',
    lugar: 'Buenos Aires, Argentina',
    fechas: '21-08-2026',
    estado: 'Finalizado',
    participantes: '38',
    descripcion: 'Visita pedagógica de estudiantes de Terapia Ocupacional de la UNSAM al CIAPAT, explorando tecnologías de apoyo y adaptación del entorno para promover autonomía e inclusión.',
    ruta: '/ficha/CRCS/CRCS26-C76F-1790600311536',
  },
  {
    codigo: '5.2.1.1.G',
    oe: 'OE.5',
    tipo: 'Formación',
    subtipo: 'Visita de estudio',
    titulo: 'Visita al Centro de Exposición Permanente del CIAPAT - Unidad de Formadoras',
    contraparte: 'Gobierno de la Ciudad Autónoma de Buenos Aires (GCBA)',
    formato: 'Presencial',
    lugar: 'Buenos Aires, Argentina',
    fechas: '25-09-2026',
    estado: 'Finalizado',
    participantes: '25',
    descripcion: 'Visita guiada del CIAPAT para cuidadores domiciliarios del GCBA en actualización profesional, interactuando con tecnologías de apoyo para mejorar la atención cotidiana y autonomía.',
    ruta: '/ficha/CRCS/CRCS26-74E2-1790600930632',
  },
  {
    codigo: '5.2.1.1.H',
    oe: 'OE.5',
    tipo: 'Evento',
    subtipo: 'Encuentro',
    titulo: 'CIAPAT - Experiencia CICLOS 2026',
    contraparte: 'Experiencia CICLOS 2026',
    formato: 'Presencial',
    lugar: 'Buenos Aires, Argentina',
    fechas: '10-10-2026',
    estado: 'Finalizado',
    participantes: 'Director Regional CR Cono Sur',
    descripcion: 'Participación del CIAPAT en la jornada inmersiva Experiencia CICLOS 2026 sobre discapacidad en Buenos Aires, promoviendo autonomía laboral, entornos accesibles e igualdad de oportunidades.',
    ruta: '/ficha/CRCS/CRCS26-54FA-1792767825609',
  },
  {
    codigo: '5.2.1.1.I',
    oe: 'OE.5',
    tipo: 'Formación',
    subtipo: 'Visita de estudio',
    titulo: 'Visita Asistentes Gerontológicos de Unidad de Formadores del Gobierno de la Ciudad Autónoma de Buenos Aires (GCBA)',
    contraparte: 'Gobierno de la Ciudad Autónoma de Buenos Aires (GCBA)',
    formato: 'Presencial',
    lugar: 'Buenos Aires, Argentina',
    fechas: '25-09-2026 al 23-10-2026',
    estado: 'Finalizado',
    participantes: '73',
    descripcion: 'Jornadas teórico-prácticas en el CIAPAT para setenta y un asistentes gerontológicos del GCBA, incorporando criterios sobre ayudas técnicas para promover autonomía y dignidad en personas mayores.',
    ruta: '/ficha/CRCS/CRCS26-F3B9-1794924064328',
  },
  {
    codigo: '5.2.1.1.J',
    oe: 'OE.5',
    tipo: 'Formación',
    subtipo: 'Visita de estudio',
    titulo: 'Visita al CIAPAT de Estudiantes la materia "Desempeño Ocupacional: Actividades de la Vida Diaria" de la Licenciatura en Terapia Ocupacional de la Universidad Nacional de Quilmes',
    contraparte: 'Universidad Nacional de Quilmes (UNQ)',
    formato: 'Presencial',
    lugar: 'Buenos Aires, Argentina',
    fechas: '09-12-2026',
    estado: 'Finalizado',
    participantes: '8',
    descripcion: 'Visita guiada en el CIAPAT para estudiantes de Terapia Ocupacional de la UNQ, explorando herramientas tecnológicas de rehabilitación con bioinformática, sensores, electromiografía e inteligencia artificial.',
    ruta: '/ficha/CRCS/CRCS26-0ECA-1797515221267',
  },
  {
    codigo: '6.2.3.1.A',
    oe: 'OT.6',
    tipo: 'Producto',
    subtipo: 'Otros',
    titulo: 'Desarrollo de aplicación web - Sistema de gestión y seguimiento de fichas de actividades (Tercer tramo)',
    contraparte: 'CR Cono Sur - Secretaría General OISS',
    formato: 'Digital',
    lugar: 'Buenos Aires, Argentina',
    fechas: '01-01-2026 al 30-09-2026',
    estado: 'Finalizado',
    participantes: 'Personal OISS',
    descripcion: 'Consolidación de la aplicación web institucional del CR Cono Sur integrando Dirección, Contabilidad y CIAPAT, centralizando documentación, trazabilidad estadística y reduciendo errores operativos.',
    ruta: '/ficha/CRCS/CRCS26-4E8F-1792446587514',
  }
];
// ============================================================================
// LOGO OFICIAL OISS
// ============================================================================
const LogoOISS = ({ onClick }) => (
  <div 
    className="oiss-logo-wrap" 
    onClick={onClick}
    style={{ cursor: 'pointer' }}
    title="Volver al inicio"
  >
    <img
      src="/img/logochico.png"
      alt="Organización Iberoamericana de Seguridad Social (OISS)"
      className="oiss-logo-img"
    />
  </div>
);


// ============================================================================
// COMPONENTE PRINCIPAL REACT (CSS ENCAPSULADO .oiss-*)
// ============================================================================
export default function InformeGestionOISS2026() {
  const [seccionActiva, setSeccionActiva] = useState('resumen');
  const [busqueda, setBusqueda] = useState('');
  const [filtroOE, setFiltroOE] = useState('TODAS');
  const [filtroTipo, setFiltroTipo] = useState('TODOS');
  const [filtroEstado, setFiltroEstado] = useState('TODOS');
  const [actividadModal, setActividadModal] = useState(null);


  const handleLogoClick = () => {
    setSeccionActiva('resumen');
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // 1. Referencia al recuadro "Estado del Ejercicio"
  const headerRef = useRef(null);
  const estadoCardRef = useRef(null);

  // 2. Manejador de navegación con scroll automático solo en móvil
 const handleSeleccionarSeccion = (id) => {
    setSeccionActiva(id);

    if (window.innerWidth < 768 && estadoCardRef.current && headerRef.current) {
      setTimeout(() => {
        const headerHeight = headerRef.current.offsetHeight;
        const cardTop = estadoCardRef.current.getBoundingClientRect().top + window.scrollY;
        const ajustePx = 175
          
          // solo barra horizonta colocar = 175;  o -35 cartel

        window.scrollTo({
          top: cardTop - headerHeight + ajustePx,
          behavior: 'smooth',
        });
      }, 50);
    }
  };

  const actividadesFiltradas = useMemo(() => {
    return CATALOGO_ACTIVIDADES.filter((item) => {
      const q = busqueda.toLowerCase();
      const coincideTexto =
        item.titulo.toLowerCase().includes(q) ||
        item.contraparte.toLowerCase().includes(q) ||
        item.codigo.toLowerCase().includes(q) ||
        item.descripcion.toLowerCase().includes(q);

      const coincideOE = filtroOE === 'TODAS' || item.oe === filtroOE;
      const coincideTipo = filtroTipo === 'TODOS' || item.tipo === filtroTipo;
      const coincideEstado =
        filtroEstado === 'TODOS' ||
        (filtroEstado === 'FINALIZADO' && item.estado.toLowerCase().includes('finalizado')) ||
        (filtroEstado === 'EN_CURSO' && item.estado.toLowerCase().includes('curso'));

      return coincideTexto && coincideOE && coincideTipo && coincideEstado;
    });
  }, [busqueda, filtroOE, filtroTipo, filtroEstado]);

  return (
    <div className="oiss-app">
      <style>{`
        .oiss-app {
          font-family: 'Segoe UI', -apple-system, BlinkMacSystemFont, Roboto, Helvetica, Arial, sans-serif;
          background-color: #f8fafc;
          color: #1e293b;
          min-height: 100vh;
          line-height: 1.5;
          box-sizing: border-box;
        }
        .oiss-app *, .oiss-app *::before, .oiss-app *::after {
          box-sizing: inherit;
        }
        .oiss-container {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 24px;
        }
        .oiss-logo-img {
          height: 70px;
          width: auto;
          max-width: 220px;
          object-fit: contain;
          display: block;
        }
        .oiss-header {
          position: sticky;
          top: 0;
          z-index: 30;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(8px);
          border-bottom: 1px solid #e2e8f0;
          box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
        }
        .oiss-header-inner {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          padding: 12px 24px;
          max-width: 1280px;
          margin: 0 auto;
        }
        .oiss-logo-wrap {
          display: flex;
          align-items: center;
          gap: 12px;
          user-select: none;
        }
        .oiss-logo-acronym {
          font-size: 24px;
          font-weight: 800;
          color: #218C44;
          line-height: 1;
          letter-spacing: -0.5px;
        }
        .oiss-logo-sub {
          font-size: 10px;
          font-weight: 700;
          color: #0066B3;
          text-transform: uppercase;
          letter-spacing: 0.6px;
          line-height: 1.25;
        }
        .oiss-nav {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .oiss-nav-btn {
          border: none;
          background: transparent;
          color: #475569;
          font-size: 13px;
          font-weight: 600;
          padding: 7px 14px;
          border-radius: 8px;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .oiss-nav-btn:hover {
          background-color: #f1f5f9;
        }
        .oiss-nav-btn.active {
          background-color: #0066B3;
          color: #ffffff;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
        }
        .oiss-print-btn {
          border: none;
          background-color: #218C44;
          color: #ffffff;
          font-size: 12.5px;
          font-weight: 600;
          padding: 8px 15px;
          border-radius: 8px;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.12);
        }
        .oiss-print-btn:hover {
          opacity: 0.9;
        }
        .oiss-hero {
          background: linear-gradient(135deg, #004C87 0%, #0066B3 55%, #218C44 100%);
          color: #ffffff;
          padding: 40px 0;
          border-bottom: 1px solid #e2e8f0;
        }
        .oiss-hero-grid {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 24px;
        }
        .oiss-hero-main {
          flex: 1 1 620px;
        }
        .oiss-badge-pill {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255, 255, 255, 0.15);
          padding: 5px 12px;
          border-radius: 999px;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.4px;
          text-transform: uppercase;
          margin-bottom: 12px;
        }
        .oiss-hero-title {
          margin: 0;
          font-size: 34px;
          font-weight: 800;
          line-height: 1.15;
          letter-spacing: -0.5px;
        }
        .oiss-hero-desc {
          margin: 12px 0 12px 0;
          font-size: 15px;
          color: #eff6ff;
          max-width: 760px;
        }
        .oiss-hero-status {
          flex: 0 0 270px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(8px);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 16px;
          padding: 18px 20px;
        }
        .oiss-status-label {
          font-size: 11px;
          text-transform: uppercase;
          letter-spacing: 0.7px;
          color: #dbeafe;
          font-weight: 600;
        }
        .oiss-status-val {
          font-size: 20px;
          font-weight: 700;
          margin-top: 4px;
        }
        .oiss-status-rows {
          margin-top: 12px;
          padding-top: 12px;
          border-top: 1px solid rgba(255, 255, 255, 0.15);
          font-size: 12px;
          color: #eff6ff;
        }
        .oiss-status-row {
          display: flex;
          justify-content: space-between;
          margin-top: 4px;
        }
        .oiss-main {
          padding: 32px 0 48px 0;
        }
        .oiss-section-space {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .oiss-kpi-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
          gap: 20px;
        }
        .oiss-card {
          background: #ffffff;
          border-radius: 16px;
          padding: 22px;
          border: 1px solid #e2e8f0;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.04);
        }
        .oiss-kpi-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        .oiss-kpi-title {
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          color: #64748b;
        }
        .oiss-kpi-value {
          font-size: 32px;
          font-weight: 800;
          margin-top: 8px;
          line-height: 1.1;
        }
        .oiss-kpi-sub {
          margin: 8px 0 0 0;
          font-size: 12.5px;
          color: #475569;
          font-weight: 500;
        }
        .oiss-card-header {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 10px;
          margin-bottom: 20px;
        }
        .oiss-h2 {
          margin: 0;
          font-size: 18px;
          font-weight: 700;
          color: #0f172a;
        }
        .oiss-subtitle {
          margin: 3px 0 0 0;
          font-size: 12.5px;
          color: #64748b;
        }
        .oiss-pill-blue {
          background: #eff6ff;
          color: #1e40af;
          font-size: 12px;
          font-weight: 600;
          padding: 4px 12px;
          border-radius: 999px;
        }
        .oiss-bar-item {
          margin-bottom: 14px;
        }
        .oiss-bar-labels {
          display: flex;
          justify-content: space-between;
          font-size: 13.5px;
          font-weight: 600;
          margin-bottom: 6px;
        }
        .oiss-bar-track {
          width: 100%;
          height: 12px;
          background: #f1f5f9;
          border-radius: 999px;
          overflow: hidden;
        }
        .oiss-bar-fill {
          height: 100%;
          border-radius: 999px;
          transition: width 0.4s ease;
        }
        .oiss-two-col {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(340px, 1fr));
          gap: 20px;
        }
        .oiss-tag-green {
          display: inline-block;
          background: #218C44;
          color: #ffffff;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          padding: 4px 10px;
          border-radius: 6px;
          margin-bottom: 10px;
        }
        .oiss-alert-box {
          background: #fffbeb;
          border: 1px solid #fde68a;
          border-radius: 16px;
          padding: 22px;
        }
        .oiss-alert-title {
          color: #92400e;
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 8px;
        }
        .oiss-gender-bar {
          display: flex;
          height: 24px;
          border-radius: 999px;
          overflow: hidden;
          font-size: 12px;
          font-weight: 700;
          color: #ffffff;
          margin: 10px 0 16px 0;
        }
        .oiss-gender-seg {
          display: flex;
          align-items: center;
          justify-content: center;
          white-space: nowrap;
          padding: 0 8px;
        }
        .oiss-mini-grid-3 {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
          margin-top: 12px;
          text-align: center;
        }
        .oiss-mini-stat {
          padding: 10px 8px;
          border-radius: 12px;
        }
        .oiss-conv-header {
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 8px;
          margin-bottom: 10px;
        }
        .oiss-code-badge {
          font-family: monospace;
          font-size: 11.5px;
          font-weight: 700;
          background: #f1f5f9;
          color: #334155;
          padding: 3px 8px;
          border-radius: 6px;
        }
        .oiss-status-pill {
          font-size: 11.5px;
          font-weight: 700;
          color: #ffffff;
          padding: 4px 12px;
          border-radius: 999px;
        }
        .oiss-hito-list {
          list-style: none;
          padding: 0;
          margin: 8px 0 0 0;
        }
        .oiss-hito-list li {
          font-size: 12.5px;
          color: #334155;
          margin-bottom: 6px;
          display: flex;
          gap: 8px;
        }
        .oiss-filter-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
          gap: 12px;
          margin-top: 16px;
        }
        .oiss-input, .oiss-select {
          width: 100%;
          padding: 9px 14px;
          border-radius: 10px;
          border: 1px solid #cbd5e1;
          font-size: 13.5px;
          background: #ffffff;
          color: #1e293b;
        }
        .oiss-cat-item {
          background: #ffffff;
          border: 1px solid #e2e8f0;
          border-radius: 14px;
          padding: 18px 20px;
          display: flex;
          flex-wrap: wrap;
          justify-content: space-between;
          align-items: center;
          gap: 16px;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 1px 2px rgba(0, 0, 0, 0.03);
        }
        .oiss-cat-item:hover {
          border-color: #60a5fa;
          box-shadow: 0 4px 12px rgba(0, 102, 179, 0.08);
        }
        .oiss-cat-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-bottom: 6px;
        }
        .oiss-modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 50;
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(2px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
        }
        .oiss-modal {
          background: #ffffff;
          border-radius: 18px;
          max-width: 660px;
          width: 100%;
          padding: 24px;
          box-shadow: 0 20px 50px rgba(0, 0, 0, 0.25);
          border: 1px solid #e2e8f0;
        }
        .oiss-modal-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          background: #f8fafc;
          padding: 16px;
          border-radius: 12px;
          margin: 16px 0;
          font-size: 12.5px;
        }
        .oiss-footer {
          background: #ffffff;
          border-top: 1px solid #e2e8f0;
          margin-top: 48px;
          padding: 24px 16px;
          text-align: center;
          font-size: 12.5px;
          color: #64748b;
        }
        @media print {
          .oiss-header, .oiss-print-btn { display: none !important; }
          .oiss-app { background: #ffffff; }
        }

        @media (max-width: 767px) {
          .oiss-hero-status {
            scroll-margin-top: 10px;
          }
        }


      `}</style>

      {/* BARRA DE NAVEGACIÓN INSTITUCIONAL */}
      <header ref={headerRef} className="oiss-header">
        <div className="oiss-header-inner">
          <LogoOISS onClick={handleLogoClick}/>

          <nav className="oiss-nav">
            {[
              { id: 'resumen', label: '1. Indicadores de Gestión' },
              { id: 'estadisticas', label: '2. Estadísticas' },
              { id: 'alcances', label: '3. Actores' },
              { id: 'convenios', label: '4. Convenios Estratégicos' },
              { id: 'catalogo', label: '5. Catálogo Actividades' },
              { id: 'hoja_ruta', label: '6. Hoja de Ruta 2027' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleSeleccionarSeccion(tab.id)}
                className={`oiss-nav-btn ${seccionActiva === tab.id ? 'active' : ''}`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <button onClick={() => window.print()} className="oiss-print-btn none">
            <span>🖨️</span> Exportar / Imprimir
          </button>
        </div>
      </header>

      {/* HERO BANNER EJECUTIVO */}
      <section className="oiss-hero">
        <div className="oiss-container oiss-hero-grid">
          <div className="oiss-hero-main">
            <div className="oiss-badge-pill">
              <span>📍 Centro Regional Cono Sur · Buenos Aires, Argentina</span>
              <span>•</span>
              <span>Plan Estratégico 2024–2030</span>
            </div>
            <h1 className="oiss-hero-title">
              Informe de Desarrollo y Gestión de Actividades 2026
            </h1>
            <p className="oiss-hero-desc">
              Balance consolidado al cierre de diciembre de 2026: sistematización de 73 acciones
              institucionales, asistencia técnica de alto impacto, transformación digital en
              Seguridad y Salud en el Trabajo (SST) y articulación federal en el Cono Sur.
            </p>
          </div>

          <div ref={estadoCardRef} className="oiss-hero-status">
            <div className="oiss-status-label">Estado del Ejercicio</div>
            <div className="oiss-status-val">Cierre Consolidado Dic. 2026</div>
            <div className="oiss-status-rows">
              <div className="oiss-status-row">
                <span>Trazabilidad QR:</span>
                <strong>100% Digitalizada</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONTENIDO PRINCIPAL */}
      <main className="oiss-container oiss-main">
        {/* SECCIÓN 1: RESUMEN EJECUTIVO Y KPIS */}
        {seccionActiva === 'resumen' && (
          <div className="oiss-section-space">
            <div className="oiss-kpi-grid">
              {KPIS_PRINCIPALES.map((kpi) => (
                <div key={kpi.id} className="oiss-card">
                  <div className="oiss-kpi-top">
                    <span className="oiss-kpi-title">{kpi.titulo}</span>
                    <span style={{ fontSize: '20px' }}>{kpi.icono}</span>
                  </div>
                  <div className="oiss-kpi-value" style={{ color: kpi.color }}>
                    {kpi.valor}
                  </div>
                  <p className="oiss-kpi-sub">{kpi.subtexto}</p>
                </div>
              ))}
            </div>

            <div className="oiss-card">
              <div className="oiss-card-header">
                <div>
                  <h2 className="oiss-h2">Cumplimiento del Plan Estratégico OISS 2024–2030</h2>
                  <p className="oiss-subtitle">
                    Distribución de las 73 actividades según Orientación Estratégica (OE) y Línea de Acción
                  </p>
                </div>
                <span className="oiss-pill-blue">Total: 73 Actividades</span>
              </div>

              {ORIENTACIONES_ESTRATEGICAS.map((oe) => (
                <div key={oe.codigo} className="oiss-bar-item">
                  <div className="oiss-bar-labels">
                    <span>
                      <strong style={{ color: oe.color }}>{oe.codigo}</strong> — {oe.nombre}
                    </span>
                    <span>
                      {oe.cantidad} act. ({oe.porcentaje.toFixed(2)}%)
                    </span>
                  </div>
                  <div className="oiss-bar-track">
                    <div
                      className="oiss-bar-fill"
                      style={{
                        width: `${Math.max(oe.porcentaje, oe.cantidad > 0 ? 1.5 : 0)}%`,
                        backgroundColor: oe.color,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <div className="oiss-two-col">
              <div className="oiss-card">
                <span className="oiss-tag-green">Modernización Administrativa · LLA 2.3</span>
                <h3 className="oiss-h2" style={{ fontSize: '17px' }}>
                  Sistema Web de Gestión y Seguimiento de Fichas de Actividades
                </h3>
                <p style={{ margin: '10px 0 0 0', fontSize: '14px', color: '#475569' }}>
                  Durante 2026 se completó el tercer tramo de desarrollo de la plataforma web
                  interna del Centro Regional Cono Sur, integrando transversalmente a{' '}
                  <strong>Dirección, Área Contable y CIAPAT</strong>. La herramienta estandariza
                  la carga de evidencias, emite fichas certificadas con <strong>códigos QR</strong>{' '}
                  y automatiza los tableros estadísticos en tiempo real.
                </p>
              </div>

              <div className="oiss-alert-box">
                <div className="oiss-alert-title">⚠️ Alerta Programática · Orientación Estratégica 2</div>
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: '#451a03' }}>
                  Vacancia de Imputación Directa en OE.2 (0,00%)
                </h3>
                <p style={{ margin: '8px 0 0 0', fontSize: '12.5px', color: '#78350f' }}>
                  Si bien se proyectaron estándares sobre el Convenios Bi y Multilaterales en algunos encuentros locales o en foros iberoamericanoscomo{' '}<strong>PREVENCIA 2026 (Barcelona)</strong>, no se imputaron actividades
                  específicas bajo OE.2 (CMISS y acuerdos multilaterales), constituyendo la
                  prioridad n.º 1 de planificación para 2027.
                </p>
              </div>
            </div>
          </div>
        )}

       {/* SECCIÓN 2: ANÁLISIS ESTADÍSTICO Y PARIDAD DE GÉNERO */}
        {seccionActiva === 'estadisticas' && (
          <div className="oiss-section-space">
            <div className="oiss-card">
              <h2 className="oiss-h2">Distribución por Tipología de Actividad (N = 79)</h2>
              <p className="oiss-subtitle" style={{ marginBottom: '20px' }}>
                El 55,7% de la gestión se concentra en Asesoramiento Técnico y Productos de Conocimiento
              </p>

              <div className="oiss-two-col">
                <div>
                  {TIPOLOGIAS_DATA.map((item) => (
                    <div
                      key={item.codigo}
                      style={{
                        padding: '12px',
                        borderRadius: '12px',
                        background: '#f8fafc',
                        border: '1px solid #f1f5f9',
                        marginBottom: '12px',
                      }}
                    >
                      <div className="oiss-bar-labels">
                        <span>
                          <span
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              width: '22px',
                              height: '22px',
                              borderRadius: '6px',
                              backgroundColor: item.color,
                              color: '#ffffff',
                              fontSize: '11px',
                              fontWeight: 800,
                              marginRight: '8px',
                            }}
                          >
                            {item.codigo}
                          </span>
                          {item.tipo}
                        </span>
                        <span style={{ color: item.color }}>
                          {item.cantidad} ({item.porcentaje}%)
                        </span>
                      </div>
                      <div className="oiss-bar-track" style={{ height: '8px' }}>
                        <div
                          className="oiss-bar-fill"
                          style={{
                            width: `${Math.max(item.porcentaje, item.cantidad > 0 ? 1.9 : 0)}%`,
                            backgroundColor: item.color,
                          }}
                        />
                      </div>
                      <p style={{ margin: '6px 0 0 0', fontSize: '11px', color: '#64748b' }}>
                        {item.subtipos}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="oiss-section-space" style={{ gap: '16px' }}>
                  <div className="oiss-card" style={{ background: '#f8fafc' }}>
                    <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 700, color: '#1e293b' }}>
                      Participación por Género — Asistentes (1.519 personas)
                    </h3>
                    <div className="oiss-gender-bar">
                      <div className="oiss-gender-seg" style={{ width: '56.5%', backgroundColor: '#218C44' }}>
                        Mujeres 56,5% (858)
                      </div>
                      <div className="oiss-gender-seg" style={{ width: '43.5%', backgroundColor: '#0066B3' }}>
                        Hombres 43,5% (661)
                      </div>
                    </div>
                    <p style={{ margin: 0, fontSize: '12px', color: '#64748b' }}>
                      Mayoría femenina en instancias de capacitación, sensibilización y diálogo social.
                    </p>
                  </div>

                  <div className="oiss-card" style={{ background: '#f8fafc' }}>
                    <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 700, color: '#1e293b' }}>
                      Participación por Género — Ponentes (97 especialistas)
                    </h3>
                    <div className="oiss-gender-bar">
                      <div className="oiss-gender-seg" style={{ width: '58.8%', backgroundColor: '#0066B3' }}>
                        Hombres 58,8% (57)
                      </div>
                      <div className="oiss-gender-seg" style={{ width: '41.2%', backgroundColor: '#218C44' }}>
                        Mujeres 41,2% (40)
                      </div>
                    </div>
                    <p style={{ margin: 0, fontSize: '12px', color: '#64748b' }}>
                      Meta 2027: alcanzar paridad plena (50/50) en paneles técnicos y magistrales.
                    </p>
                  </div>

                  <div className="oiss-card">
                    <h3 style={{ margin: 0, fontSize: '14px', fontWeight: 700, color: '#1e293b' }}>
                      Enfoques Transversales Aplicados (79 registros)
                    </h3>
                    <div className="oiss-mini-grid-3">
                      <div className="oiss-mini-stat" style={{ background: '#f0fdf4', border: '1px solid #dcfce7' }}>
                        <div style={{ fontSize: '18px', fontWeight: 800, color: '#15803d' }}>30</div>
                        <div style={{ fontSize: '11px', fontWeight: 600, color: '#14532d' }}>Enfoque de Género</div>
                      </div>
                      <div className="oiss-mini-stat" style={{ background: '#eff6ff', border: '1px solid #dbeafe' }}>
                        <div style={{ fontSize: '18px', fontWeight: 800, color: '#1d4ed8' }}>23</div>
                        <div style={{ fontSize: '11px', fontWeight: 600, color: '#1e3a8a' }}>Huella Reducida</div>
                      </div>
                      <div className="oiss-mini-stat" style={{ background: '#f1f5f9', border: '1px solid #e2e8f0' }}>
                        <div style={{ fontSize: '18px', fontWeight: 800, color: '#334155' }}>26</div>
                        <div style={{ fontSize: '11px', fontWeight: 600, color: '#1e293b' }}>Espacio Accesible</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

        {/* SECCIÓN 3: ACTORES */}
        {seccionActiva === 'alcances' && (
          <div className="oiss-section-space">
            <div className="oiss-card">
              {/* Encabezado */}
              <div className="oiss-card-header">
                <div>
                  <h2 className="oiss-h2">Alcance por Actores Sociales y Público Objetivo</h2>
                  <p className="oiss-subtitle">
                    Presencia institucional y multisectorial consolidada sobre el total de actividades finalizadas
                  </p>
                </div>
                <span className="oiss-pill-blue">137 Participaciones Sectoriales</span>
              </div>

              {/* Grilla principal de 2 columnas */}
              <div className="oiss-two-col">
                {/* COLUMNA IZQUIERDA: Barras horizontales por grupo consolidado */}
                <div className='mt-20'>
                  {ALCANCE_SECTORES_CONSOLIDADO.map((item) => (
                    <div key={item.id} className="oiss-bar-item">
                      <div className="oiss-bar-labels">
                        <span>{item.grupo}</span>
                        <span style={{ color: item.color }}>
                          {item.actividades} act. ({item.porcentajeActividades.toFixed(1)}%)
                        </span>
                      </div>
                      <div className="oiss-bar-track" style={{ height: '10px' }}>
                        <div
                          className="oiss-bar-fill"
                          style={{
                            width: `${item.porcentajeActividades}%`,
                            backgroundColor: item.color,
                          }}
                        />
                      </div>
                      <p style={{ margin: '4px 0 0 0', fontSize: '11px', color: '#64748b' }}>
                        {item.perfiles}
                      </p>
                    </div>
                  ))}
                </div>

                {/* COLUMNA DERECHA: Síntesis + Barra Apilada de 7 Categorías + Tarjetas KPI */}
                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '16px',
                  }}
                >
                  {/* 1. Tarjeta narrativa superior */}
                  <div className="oiss-card" style={{ background: '#f8fafc', padding: '18px' }}>
                    <span className="oiss-tag-green">Articulación Multisectorial</span>
                    <h3 style={{ margin: '0 0 8px 0', fontSize: '15px', fontWeight: 700, color: '#0f172a' }}>
                      Diálogo Técnico entre Estado, Instituciones Miembros y Sociedad Civil
                    </h3>
                    <p style={{ margin: 0, fontSize: '13px', color: '#475569', lineHeight: 1.55 }}>
                      El análisis de destinatarios demuestra un equilibrio sólido entre el fortalecimiento
                      institucional directo —con presencia del <strong>Sector Público (53,2%)</strong> y de las{' '}
                      <strong>Instituciones Miembros de la OISS (53,2%)</strong> en más de la mitad de la
                      agenda— y la apertura hacia la academia, organizaciones de la sociedad civil y el
                      sector privado.
                    </p>
                  </div>

                  {/* 2. NUEVO BLOQUE: Barra apilada de distribución por menciones (7 categorías) */}
                  <div
                    className="oiss-card"
                    style={{
                      background: '#ffffff',
                      border: '1px solid #e2e8f0',
                      padding: '16px 18px',
                    }}
                  >
                    <div
                      style={{
                        fontSize: '13px',
                        fontWeight: 700,
                        color: '#0f172a',
                        marginBottom: '10px',
                      }}
                    >
                      Distribución por Menciones ({MENCIONES_7_CATEGORIAS.totalMenciones} menciones totales en{' '}
                      {MENCIONES_7_CATEGORIAS.categorias.length} categorías):
                    </div>

                    {/* Barra horizontal segmentada */}
                    {(() => {
                      const sumaPorcentajes = MENCIONES_7_CATEGORIAS.categorias.reduce(
                        (acc, cat) => acc + cat.porcentaje,
                        0
                      );

                      return (
                        <div
                          style={{
                            display: 'flex',
                            width: '100%',
                            height: '28px',
                            borderRadius: '6px',
                            overflow: 'hidden',
                            gap: '2px',
                            backgroundColor: '#f1f5f9',
                          }}
                        >
                          {MENCIONES_7_CATEGORIAS.categorias.map((cat) => {
                            const anchoNormalizado = (cat.porcentaje / sumaPorcentajes) * 100;
                            return (
                              <div
                                key={cat.id}
                                title={`${cat.etiquetaCorta}: ${cat.porcentaje.toString().replace('.', ',')}% (${cat.menciones} menciones)`}
                                style={{
                                  width: `${anchoNormalizado}%`,
                                  backgroundColor: cat.color,
                                  color: '#ffffff',
                                  fontSize: '11px',
                                  fontWeight: 700,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  whiteSpace: 'nowrap',
                                  overflow: 'hidden',
                                  padding: '0 2px',
                                  transition: 'opacity 0.2s ease',
                                }}
                              >
                                {cat.porcentaje.toFixed(1)}%
                              </div>
                            );
                          })}
                        </div>
                      );
                    })()}

                    {/* Leyenda de las 7 categorías */}
                    <div
                      style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: '8px 14px',
                        marginTop: '12px',
                      }}
                    >
                      {MENCIONES_7_CATEGORIAS.categorias.map((cat) => (
                        <div
                          key={cat.id}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '6px',
                            fontSize: '11.5px',
                            color: '#334155',
                            fontWeight: 500,
                          }}
                        >
                          <span
                            style={{
                              width: '10px',
                              height: '10px',
                              borderRadius: '3px',
                              backgroundColor: cat.color,
                              flexShrink: 0,
                            }}
                          />
                          <span>
                            {cat.etiquetaCorta} ({cat.porcentaje.toString().replace('.', ',')}%)
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* 3. Tarjetas resumen inferiores (64,3% y 35,7%) */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '12px' }}>
                    <div
                      className="oiss-mini-stat"
                      style={{
                        background: '#eff6ff',
                        border: '1px solid #dbeafe',
                        padding: '14px',
                      }}
                    >
                      <div style={{ fontSize: '22px', fontWeight: 800, color: '#0066B3' }}>61,3%</div>
                      <div
                        style={{
                          fontSize: '11.5px',
                          fontWeight: 700,
                          color: '#1e3a8a',
                          marginTop: '2px',
                        }}
                      >
                        Núcleo Institucional
                      </div>
                      <div style={{ fontSize: '11px', color: '#475569', marginTop: '4px' }}>
                        Sector Público + Instituciones Miembros sobre el total de participaciones
                      </div>
                    </div>

                    <div
                      className="oiss-mini-stat"
                      style={{
                        background: '#f0fdf4',
                        border: '1px solid #dcfce7',
                        padding: '14px',
                      }}
                    >
                      <div style={{ fontSize: '22px', fontWeight: 800, color: '#218C44' }}>38,7%</div>
                      <div
                        style={{
                          fontSize: '11.5px',
                          fontWeight: 700,
                          color: '#14532d',
                          marginTop: '2px',
                        }}
                      >
                        Ecosistema Ampliado
                      </div>
                      <div style={{ fontSize: '11px', color: '#475569', marginTop: '4px' }}>
                        Academia, ONG, Sector Privado y Ciudadanía en general
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SECCIÓN 4: CONVENIOS */}
        {seccionActiva === 'convenios' && (
          <div className="oiss-section-space">
            <div>
              <h2 className="oiss-h2" style={{ fontSize: '20px', marginLeft: '15px' }}>
                Convenios Estratégicos y Asistencia Técnica Federal
              </h2>
              <p className="oiss-subtitle" style={{  marginLeft: '15px' }}>
                Principales instrumentos de cooperación ejecutados por el Centro Regional Cono Sur durante 2026
              </p>
            </div>

            <div className="oiss-two-col">
              {CONVENIOS_DESTACADOS.map((conv) => (
                <div key={conv.id} className="oiss-card">
                  <div className="oiss-conv-header">
                    <span className="oiss-code-badge">{conv.codigo}</span>
                    <span
                      className="oiss-status-pill"
                      style={{
                        backgroundColor: conv.estado.includes('Finalizado') ? '#218C44' : '#0066B3',
                      }}
                    >
                      {conv.estado}
                    </span>
                  </div>

                  <h3 className="oiss-h2" style={{ fontSize: '17px' }}>
                    {conv.titulo}
                  </h3>
                  <div style={{ fontSize: '12px', fontWeight: 600, color: '#64748b', marginTop: '2px' }}>
                    {conv.entidad}
                  </div>
                  <p style={{ margin: '12px 0 0 0', fontSize: '14px', color: '#475569' }}>
                    {conv.resumen}
                  </p>

                  <div style={{ marginTop: '14px', paddingTop: '14px', borderTop: '1px solid #f1f5f9' }}>
                    <div style={{ fontSize: '11.5px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: '#64748b' }}>
                      Entregables e Hitos Clave:
                    </div>
                    <ul className="oiss-hito-list">
                      {conv.hitos.map((hito, idx) => (
                        <li key={idx}>
                          <span style={{ color: '#218C44', fontWeight: 700 }}>✓</span>
                          <span>{hito}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SECCIÓN 5: CATÁLOGO MAESTRO BUSCABLE Y FILTRABLE (79 ACTIVIDADES) */}
        {seccionActiva === 'catalogo' && (
          <div className="oiss-section-space">
            <div className="oiss-card">
              <div className="oiss-card-header" style={{ marginBottom: 0 }}>
                <div>
                  <h2 className="oiss-h2">Catálogo Maestro de Actividades y Fichas Técnicas</h2>
                  <p className="oiss-subtitle">
                    Filtra por código, orientación estratégica, tipología o estado de ejecución
                  </p>
                </div>
                <span className="oiss-code-badge" style={{ padding: '5px 12px' }}>
                  Mostrando {actividadesFiltradas.length} de {CATALOGO_ACTIVIDADES.length} actividades
                </span>
              </div>

              <div className="oiss-filter-grid">
                <input
                  type="text"
                  value={busqueda}
                  onChange={(e) => setBusqueda(e.target.value)}
                  placeholder="Buscar por título, SRT, CEAMSE, IA..."
                  className="oiss-input"
                />

                <select
                  value={filtroOE}
                  onChange={(e) => setFiltroOE(e.target.value)}
                  className="oiss-select"
                >
                  <option value="TODAS">Todas las Orientaciones (OE)</option>
                  <option value="OE.1">OE.1 - Seguridad y Salud (SST)</option>
                  <option value="OE.3">OE.3 - Gobernanza y Digitalización</option>
                  <option value="OE.4">OE.4 - Salud y Obras Sociales</option>
                  <option value="OE.5">OE.5 - Inclusión y Protección Social</option>
                  <option value="OT.6">OT.6 - Gestión Interna Calidad</option>
                </select>

                <select
                  value={filtroTipo}
                  onChange={(e) => setFiltroTipo(e.target.value)}
                  className="oiss-select"
                >
                  <option value="TODOS">Todas las Tipologías</option>
                  <option value="Asesoramiento">Asesoramiento (A)</option>
                  <option value="Producto">Producto Técnico (P)</option>
                  <option value="Evento">Evento / Foro (E)</option>
                  <option value="Formación">Formación (F)</option>
                </select>

                <select
                  value={filtroEstado}
                  onChange={(e) => setFiltroEstado(e.target.value)}
                  className="oiss-select none"
                >
                  <option value="TODOS">Todos los Estados</option>
                  <option value="FINALIZADO">Finalizado</option>
                  <option value="EN_CURSO">En curso / Prórroga 2027</option>
                </select>
              </div>
            </div>

            <div className="oiss-section-space" style={{ gap: '12px' }}>
              {actividadesFiltradas.map((act) => (
                <div
                  key={act.codigo}
                  onClick={() => setActividadModal(act)}
                  className="oiss-cat-item"
                >
                  <div style={{ flex: '1 1 580px' }}>
                    <div className="oiss-cat-tags">
                      <span className="oiss-code-badge" style={{ background: '#eff6ff', color: '#1e40af' }}>
                        {act.codigo}
                      </span>
                      <span className="oiss-code-badge">{act.oe}</span>
                      <span className="oiss-code-badge" style={{ background: '#ecfdf5', color: '#065f46' }}>
                        {act.tipo} · {act.subtipo}
                      </span>
                    </div>
                    <h3 style={{ margin: '4px 0', fontSize: '15.5px', fontWeight: 700, color: '#0f172a' }}>
                      {act.titulo}
                    </h3>
                    <p style={{ margin: '4px 0 6px 0', fontSize: '12.5px', color: '#475569' }}>
                      {act.descripcion}
                    </p>
                    <div style={{ fontSize: '11.5px', color: '#64748b' }}>
                      <strong>Contraparte:</strong> {act.contraparte} · <strong>Fechas:</strong>{' '}
                      {act.fechas}
                    </div>
                  </div>

                  <div style={{ textAlign: 'right' }}>
                    <div
                      className="oiss-status-pill"
                      style={{
                        backgroundColor: act.estado.includes('Finalizado') ? '#dcfce7' : '#fef3c7',
                        color: act.estado.includes('Finalizado') ? '#166534' : '#92400e',
                        display: 'inline-block',
                        marginBottom: '6px',
                      }}
                    >
                      {act.estado}
                    </div>
                    <div style={{ fontSize: '12px', fontWeight: 600, color: '#0066B3' }}>
                      Ver ficha técnica →
                    </div>
                  </div>
                </div>
              ))}

              {actividadesFiltradas.length === 0 && (
                <div className="oiss-card" style={{ textAlign: 'center', color: '#64748b', padding: '44px' }}>
                  No se encontraron actividades con los filtros seleccionados.
                </div>
              )}
            </div>
          </div>
        )}

        {/* SECCIÓN 7: CONCLUSIONES Y HOJA DE RUTA 2027 */}
        {seccionActiva === 'hoja_ruta' && (
          <div className="oiss-card">
            <h2 className="oiss-h2" style={{ fontSize: '20px' }}>
              Conclusiones y Recomendaciones Estratégicas para 2027
            </h2>
            <p style={{ margin: '8px 0 0 0', fontSize: '14px', color: '#475569' }}>
              El balance consolidado a diciembre de 2026 confirma un año de desempeño óptimo para el Centro Regional Cono Sur de la OISS, superando las actividades realizadas en 2025 y caracterizado por una alta capacidad de producción técnico-normativa, liderazgo en transformación digital aplicada a la seguridad social y una sólida articulación federal con organismos nacionales, gobiernos provinciales, municipios, sindicatos y cámaras empresariales.
            </p>

            <div className="oiss-two-col" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', marginTop: '24px' }}>
              <div className="oiss-card" style={{ borderTop: '4px solid #0066B3', background: '#f8fafc' }}>
                <div style={{ fontSize: '11.5px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px', color: '#1d4ed8', marginBottom: '8px' }}>
                  Eje de Acción 01
                </div>
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: '#0f172a' }}>
                  Transferencia Tecnológica e IA Regional
                </h3>
                <p style={{ margin: '8px 0 0 0', fontSize: '12.5px', color: '#475569' }}>
                  Capitalizar los desarrollos en Prevención 4.0, analítica actuarial,
                  automatización estadística y arquitectura de IA local (SRT y obras sociales)
                  para escalar soluciones interoperables hacia otras instituciones miembros del
                  Cono Sur.
                </p>
              </div>

              <div className="oiss-card" style={{ borderTop: '4px solid #218C44', background: '#f8fafc' }}>
                <div style={{ fontSize: '11.5px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px', color: '#15803d', marginBottom: '8px' }}>
                  Eje de Acción 02
                </div>
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: '#0f172a' }}>
                  Incidencia Normativa y Sostenibilidad
                </h3>
                <p style={{ margin: '8px 0 0 0', fontSize: '12.5px', color: '#475569' }}>
                  Dar seguimiento institucional a los paquetes de reforma elaborados durante
                  2026: reforma de segunda generación de la Ley N.º 27.348, evaluación de
                  invalidez previsional ANSES-SRT, trabajadores de plataformas y regímenes
                  especiales.
                </p>
              </div>

              <div className="oiss-card" style={{ borderTop: '4px solid #0284C7', background: '#f8fafc' }}>
                <div style={{ fontSize: '11.5px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.5px', color: '#0369a1', marginBottom: '8px' }}>
                  Eje de Acción 03
                </div>
                <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: '#0f172a' }}>
                  Activación Programática de la OE2
                </h3>
                <p style={{ margin: '8px 0 0 0', fontSize: '12.5px', color: '#475569' }}>
                  Incorporar en la planificación operativa 2027 líneas específicas bajo Orientación Estrategica 2
                  para dinamizar la aplicación del Convenio Multilateral Iberoamericano de
                  Seguridad Social (CMISS) y la cooperación transfronteriza en el Cono Sur.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* MODAL DETALLE DE FICHA TÉCNICA */}
      {actividadModal && (
        <div className="oiss-modal-backdrop" onClick={() => setActividadModal(null)}>
          <div className="oiss-modal" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px', borderBottom: '1px solid #f1f5f9', paddingBottom: '14px' }}>
              <div>
                <span className="oiss-code-badge" style={{ background: '#eff6ff', color: '#1e40af' }}>
                  Ficha Certificada · {actividadModal.codigo}
                </span>
                <h3 style={{ margin: '8px 0 0 0', fontSize: '18px', fontWeight: 700, color: '#0f172a' }}>
                  {actividadModal.titulo}
                </h3>
              </div>
               <Link to={actividadModal.ruta} target='_blank'>
                <QrFicha urlFicha={actividadModal.ruta} QrSize={70} />
               </Link>
              <button
                onClick={() => setActividadModal(null)}
                style={{ border: 'none', background: 'transparent', fontSize: '20px', fontWeight: 700, color: '#94a3b8', cursor: 'pointer' }}
              >
                ✕
              </button>
            </div>

            <div className="oiss-modal-grid">
              <div>
                <span style={{ color: '#64748b', display: 'block', fontSize: '11px' }}>Orientación Estratégica:</span>
                <strong style={{ color: '#1e293b' }}>{actividadModal.oe}</strong>
              </div>
              <div>
                <span style={{ color: '#64748b', display: 'block', fontSize: '11px' }}>Tipología y Subtipo:</span>
                <strong style={{ color: '#1e293b' }}>
                  {actividadModal.tipo} ({actividadModal.subtipo})
                </strong>
              </div>
              <div>
                <span style={{ color: '#64748b', display: 'block', fontSize: '11px' }}>Contraparte / Co-financiador:</span>
                <strong style={{ color: '#1e293b' }}>{actividadModal.contraparte}</strong>
              </div>
              <div>
                <span style={{ color: '#64748b', display: 'block', fontSize: '11px' }}>Modalidad y Lugar:</span>
                <strong style={{ color: '#1e293b' }}>
                  {actividadModal.formato} · {actividadModal.lugar}
                </strong>
              </div>
              <div>
                <span style={{ color: '#64748b', display: 'block', fontSize: '11px' }}>Período de Ejecución:</span>
                <strong style={{ color: '#1e293b' }}>{actividadModal.fechas}</strong>
              </div>
              <div>
                <span style={{ color: '#64748b', display: 'block', fontSize: '11px' }}>Participación / Alcance:</span>
                <strong style={{ color: '#1e293b' }}>{actividadModal.participantes}</strong>
              </div>
            </div>

            <div>
              <h4 style={{ margin: '0 0 6px 0', fontSize: '11.5px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.5px', color: '#64748b' }}>
                Descripción Técnica de la Actividad
              </h4>
              <p style={{ margin: 0, fontSize: '14px', color: '#334155' }}>
                {actividadModal.descripcion}
              </p>
            </div>

            <div style={{ marginTop: '20px', paddingTop: '14px', borderTop: '1px solid #f1f5f9', textAlign: 'right' }}>
              <button
                onClick={() => setActividadModal(null)}
                className="oiss-nav-btn active"
              >
                Cerrar Ficha
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PIE DE PÁGINA */}
      <footer className="oiss-footer">
        <p style={{ margin: 0, fontWeight: 600, color: '#334155' }}>
          Centro Regional Cono Sur · Organización Iberoamericana de Seguridad Social (OISS)
        </p>
        <p style={{ margin: '4px 0 0 0' }}>
          Sarmiento 1136, Ciudad Autónoma de Buenos Aires, Argentina · Consolidado Diciembre 2026
        </p>
      </footer>
    </div>
  );
}