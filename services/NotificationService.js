const { v4: uuidv4 } = require("uuid");
const NotificationRepository = require("../repositories/NotificationRepository");
const EmailService = require("./email/EmailService");

class NotificationService {
  constructor() {
    this.repo = new NotificationRepository();
    this.emailService = new EmailService();
  }

  create(type, action, ticketId, ticket) {
    const notification = {
      id: uuidv4(),
      type,
      action,
      status: "pending",
      ticketId
    };
    if (type === "email") {
      const summary = ticket ?
        `<ul>
          <li><strong>Título:</strong> ${ticket.title}</li>
          <li><strong>Descripción:</strong> ${ticket.description || "Sin descripción"}</li>
          <li><strong>Estado:</strong> ${ticket.status}</li>
          <li><strong>Prioridad:</strong> ${ticket.priority}</li>
          <li><strong>Asignado a:</strong> ${ticket.assignedUser || "Sin asignar"}</li>
        </ul>` : "";
      this.emailService.sendEmail({
        to: "lusen121502@gmail.com",
        subject: `Nuevo Ticket: ${ticket?.title || ticketId}`,
        htmlBody: `
          <h1>${action}</h1>
          <h2>Acción realizada: ${action}</h2>
          <h3>Resumen del ticket:</h3>
          ${summary}
        `
      });
    }
    return this.repo.save(notification);
  }

  list() {
    return this.repo.findAll();
  }

  listByTicket(ticketId) {
    return this.repo.findByTicketId(ticketId);
  }
}

module.exports = NotificationService;