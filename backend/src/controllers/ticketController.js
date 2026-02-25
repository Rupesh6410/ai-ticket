import asyncHandler from "../middlewares/asyncHandlers.js";
import {
  analyzeAndSaveTicket,
  getAllTickets,
} from "../services/ticketService.js";

export const analyzeTicketController = asyncHandler(async (req, res) => {
  const { message } = req.body;

  if (!message || message.trim() === "") {
    const error = new Error("Message is required");
    error.statusCode = 400;
    throw error;
  }

  const result = await analyzeAndSaveTicket(message);
  res.status(201).json(result);
});

export const getTicketsController = asyncHandler(async (req, res) => {
  const tickets = await getAllTickets();
  res.json(tickets);
});