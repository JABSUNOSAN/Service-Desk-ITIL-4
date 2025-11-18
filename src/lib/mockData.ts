import { Ticket } from "../App"; // <-- RUTA CORREGIDA

export const mockTickets: Ticket[] = [
  {
    id: "TKT-001",
    titulo: "No puedo acceder a la red inalámbrica",
    descripcion:
      "Desde esta mañana no puedo conectarme a la red WiFi de la oficina. Me aparece error de autenticación.",
    tipo: "incidente",
    categoria: "conectividad_inalambrica",
    prioridad: "alta",
    estado: "en_progreso",
    solicitante: "María García",
    correoSolicitante: "mgarcia@techservices.com", // <-- CAMPO AÑADIDO
    asignado: "Juan Pérez - Redes",
    fechaCreacion: new Date("2025-11-17T08:30:00"),
    fechaRespuesta: new Date("2025-11-17T08:40:00"),
    slaRespuesta: 15,
    slaResolucion: 2,
    comentarios: [
      {
        id: "c1",
        autor: "Juan Pérez",
        texto:
          "Estoy revisando la configuración del access point. En 30 minutos tengo solución.",
        fecha: new Date("2025-11-17T08:40:00"),
      },
    ],
  },
  {
    id: "TKT-002",
    titulo: "Pérdida de contraseña de dominio",
    descripcion:
      "Olvidé mi contraseña y no puedo iniciar sesión en mi equipo de trabajo.",
    tipo: "incidente",
    categoria: "contrasena_perdida",
    prioridad: "critica",
    estado: "resuelto",
    solicitante: "Carlos Rodríguez",
    correoSolicitante: "crodriguez@techservices.com", // <-- CAMPO AÑADIDO
    asignado: "Ana López - Soporte",
    fechaCreacion: new Date("2025-11-17T09:00:00"),
    fechaRespuesta: new Date("2025-11-17T09:15:00"),
    fechaResolucion: new Date("2025-11-17T09:45:00"),
    slaRespuesta: 30,
    slaResolucion: 4,
    satisfaccion: 5,
    comentarios: [
      {
        id: "c2",
        autor: "Ana López",
        texto:
          "Contraseña restablecida correctamente. Por favor cambie su contraseña al iniciar sesión.",
        fecha: new Date("2025-11-17T09:45:00"),
      },
    ],
  },
  {
    id: "TKT-003",
    titulo: "Solicitud de instalación de software Adobe Creative Suite",
    descripcion:
      "Necesito Adobe Photoshop y Illustrator para el proyecto de marketing.",
    tipo: "solicitud",
    categoria: "solicitud_configuracion",
    prioridad: "media",
    estado: "abierto",
    solicitante: "Laura Martínez",
    correoSolicitante: "lmartinez@techservices.com", // <-- CAMPO AÑADIDO
    fechaCreacion: new Date("2025-11-17T10:00:00"),
    slaRespuesta: 240,
    slaResolucion: 48,
    comentarios: [],
  },
  {
    id: "TKT-004",
    titulo: "Impresora de oficina no funciona",
    descripcion:
      "La impresora HP del tercer piso muestra error de atasco de papel pero no hay papel atascado.",
    tipo: "incidente",
    categoria: "equipo_perifericos",
    prioridad: "media",
    estado: "en_progreso",
    solicitante: "Pedro Sánchez",
    correoSolicitante: "psanchez@techservices.com", // <-- CAMPO AÑADIDO
    asignado: "Roberto Díaz - Hardware",
    fechaCreacion: new Date("2025-11-17T09:30:00"),
    fechaRespuesta: new Date("2025-11-17T11:00:00"),
    slaRespuesta: 120,
    slaResolucion: 24,
    comentarios: [
      {
        id: "c3",
        autor: "Roberto Díaz",
        texto: "Voy en camino para revisar la impresora.",
        fecha: new Date("2025-11-17T11:00:00"),
      },
    ],
  },
  {
    id: "TKT-005",
    titulo: "No puedo acceder al correo empresarial",
    descripcion: "Outlook me muestra error de conexión al servidor.",
    tipo: "incidente",
    categoria: "conectividad_correo",
    prioridad: "alta",
    estado: "abierto",
    solicitante: "Sofia Torres",
    correoSolicitante: "storres@techservices.com", // <-- CAMPO AÑADIDO
    fechaCreacion: new Date("2025-11-17T11:30:00"),
    slaRespuesta: 15,
    slaResolucion: 2,
    comentarios: [],
  },
  {
    id: "TKT-006",
    titulo: "Equipo muy lento, posible falla de hardware",
    descripcion:
      "Mi computadora está extremadamente lenta desde hace 2 días. Tarda mucho en abrir programas.",
    tipo: "incidente",
    categoria: "equipo_hardware",
    prioridad: "media",
    estado: "resuelto",
    solicitante: "Diego Ramírez",
    correoSolicitante: "dramirez@techservices.com", // <-- CAMPO AÑADIDO
    asignado: "Roberto Díaz - Hardware",
    fechaCreacion: new Date("2025-11-16T14:00:00"),
    fechaRespuesta: new Date("2025-11-16T15:30:00"),
    fechaResolucion: new Date("2025-11-17T10:00:00"),
    slaRespuesta: 120,
    slaResolucion: 24,
    satisfaccion: 4,
    comentarios: [
      {
        id: "c4",
        autor: "Roberto Díaz",
        texto:
          "Se aumentó la memoria RAM de 8GB a 16GB. El equipo ahora funciona correctamente.",
        fecha: new Date("2025-11-17T10:00:00"),
      },
    ],
  },
  {
    id: "TKT-007",
    titulo: "No puedo acceder a la intranet corporativa",
    descripcion:
      "Al intentar ingresar a intranet.techservices.com me da error 404.",
    tipo: "incidente",
    categoria: "aplicacion_intranet",
    prioridad: "alta",
    estado: "abierto",
    solicitante: "Andrea Morales",
    correoSolicitante: "amorales@techservices.com", // <-- CAMPO AÑADIDO
    fechaCreacion: new Date("2025-11-17T12:00:00"),
    slaRespuesta: 60,
    slaResolucion: 8,
    comentarios: [],
  },
  {
    id: "TKT-008",
    titulo: "Renovación de licencia de Microsoft Office",
    descripcion: "Mi licencia de Office vence en 5 días. Necesito renovación.",
    tipo: "solicitud",
    categoria: "aplicacion_licencias",
    prioridad: "media",
    estado: "en_progreso",
    solicitante: "Fernando Castro",
    correoSolicitante: "fcastro@techservices.com", // <-- CAMPO AÑADIDO
    asignado: "Ana López - Soporte",
    fechaCreacion: new Date("2025-11-16T16:00:00"),
    fechaRespuesta: new Date("2025-11-16T17:00:00"),
    slaRespuesta: 60,
    slaResolucion: 8,
    comentarios: [
      {
        id: "c5",
        autor: "Ana López",
        texto:
          "Solicitud enviada al área de compras para renovación de licencia.",
        fecha: new Date("2025-11-16T17:00:00"),
      },
    ],
  },
];

export const categorias = {
  aplicacion_acceso_pagina: "Aplicación - Acceso a Página",
  aplicacion_intranet: "Aplicación - Intranet",
  aplicacion_software: "Aplicación - Software",
  aplicacion_licencias: "Aplicación - Licencias",
  conectividad_cableada: "Conectividad - Red Cableada",
  conectividad_inalambrica: "Conectividad - Red Inalámbrica",
  conectividad_correo: "Conectividad - Correo",
  equipo_perifericos: "Equipo - Periféricos",
  equipo_hardware: "Equipo - Hardware",
  usuario_dominio: "Usuario - Dominio",
  usuario_correo: "Usuario - Correo",
  usuario_aplicaciones: "Usuario - Aplicaciones",
  contrasena_perdida: "Contraseña - Pérdida",
  contrasena_phishing: "Contraseña - Phishing",
  contrasena_debil: "Contraseña - Débil",
  solicitud_actualizacion: "Solicitud - Actualización",
  solicitud_configuracion: "Solicitud - Configuración",
  solicitud_licenciamiento: "Solicitud - Licenciamiento",
};

export const estadoLabels = {
  abierto: "Abierto",
  en_progreso: "En Progreso",
  resuelto: "Resuelto",
  cerrado: "Cerrado",
};

export const prioridadLabels = {
  critica: "Crítica",
  alta: "Alta",
  media: "Media",
  baja: "Baja",
};

export const tipoLabels = {
  incidente: "Incidente",
  solicitud: "Solicitud",
  problema: "Problema",
};

export const slaConfig = {
  conectividad_cableada: { respuesta: 15, resolucion: 2 },
  conectividad_inalambrica: { respuesta: 15, resolucion: 2 },
  conectividad_correo: { respuesta: 15, resolucion: 2 },
  usuario_dominio: { respuesta: 30, resolucion: 4 },
  usuario_correo: { respuesta: 30, resolucion: 4 },
  usuario_aplicaciones: { respuesta: 30, resolucion: 4 },
  contrasena_perdida: { respuesta: 30, resolucion: 4 },
  contrasena_phishing: { respuesta: 30, resolucion: 4 },
  contrasena_debil: { respuesta: 30, resolucion: 4 },
  aplicacion_acceso_pagina: { respuesta: 60, resolucion: 8 },
  aplicacion_intranet: { respuesta: 60, resolucion: 8 },
  aplicacion_software: { respuesta: 60, resolucion: 8 },
  aplicacion_licencias: { respuesta: 60, resolucion: 8 },
  equipo_perifericos: { respuesta: 120, resolucion: 24 },
  equipo_hardware: { respuesta: 120, resolucion: 24 },
  solicitud_actualizacion: { respuesta: 240, resolucion: 48 },
  solicitud_configuracion: { respuesta: 240, resolucion: 48 },
  solicitud_licenciamiento: { respuesta: 240, resolucion: 48 },
};
