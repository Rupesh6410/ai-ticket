import Ticket from "../models/Ticket.js";
import { analyzeTicket } from "../analyzers/ticketAnalyzer.js";

export async function analyzeAndSaveTicket(message) {
  const analysis = analyzeTicket(message);

  const ticket = await Ticket.create({
    message,
    ...analysis,
  });

  return ticket;
}

export async function getAllTickets() {
  return Ticket.find().sort({ createdAt: -1 });
}