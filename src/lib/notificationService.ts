import { Ticket } from "../App"; // <-- Ruta relativa
import { toast } from "sonner";

/**
 * SIMULACIÓN DE SERVICIO DE NOTIFICACIÓN POR CORREO
 */

type NotificationReason = "CREATED" | "STATE_CHANGED" | "COMMENT_ADDED";

export const sendEmailNotification = (
  ticket: Ticket,
  reason: NotificationReason,
  data?: any
) => {
  // 1. Mostrar notificación "Toast" en la UI (el pop-up)
  let toastMessage = "";
  switch (reason) {
    case "CREATED":
      toastMessage = `Ticket ${ticket.id} creado exitosamente.`;
      toast.success(toastMessage);
      break;
    case "STATE_CHANGED":
      toastMessage = `Ticket ${ticket.id} actualizado al estado: ${ticket.estado}.`;
      toast.info(toastMessage);
      break;
    case "COMMENT_ADDED":
      toastMessage = `Nuevo comentario añadido al ticket ${ticket.id}.`;
      toast.info(toastMessage);
      break;
  }

  // 2. Simular el envío de correo en la consola (Presiona F12 para ver esto)
  console.log("--- 📧 SIMULACIÓN DE ENVÍO DE CORREO 📧 ---");
  console.log(`DE: soporte@techservices.com`);
  console.log(`PARA: ${ticket.correoSolicitante}`);
  console.log(
    `ASUNTO: Actualización del Ticket ${ticket.id} - ${ticket.titulo}`
  );
  console.log("-----------------------------------------------");
  console.log(`Hola ${ticket.solicitante},\n`);

  switch (reason) {
    case "CREATED":
      console.log(`Hemos recibido tu ticket "${ticket.titulo}".`);
      console.log(`Un agente de soporte se pondrá en contacto contigo pronto.`);
      console.log(`\nEstado: ${ticket.estado}\nPrioridad: ${ticket.prioridad}`);
      break;
    case "STATE_CHANGED":
      console.log(
        `El estado de tu ticket ha sido actualizado a: ${ticket.estado.toUpperCase()}.`
      );
      if (ticket.asignado) {
        console.log(`El ticket ha sido asignado a: ${ticket.asignado}.`);
      }
      break;
    case "COMMENT_ADDED":
      console.log(`Se ha añadido un nuevo comentario a tu ticket:`);
      console.log(`\n> ${data.autor}: "${data.texto}"\n`);
      break;
  }

  console.log("\nGracias,\nEquipo de Soporte de TechServices");
  console.log("-----------------------------------------------");
};
