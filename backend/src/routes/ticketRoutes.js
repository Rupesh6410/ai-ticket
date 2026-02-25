import express from "express";
import {
  analyzeTicketController,
  getTicketsController,
} from "../controllers/ticketController.js";

const router = express.Router();

router.post("/analyze", analyzeTicketController);
router.get("/", getTicketsController);

export default router;