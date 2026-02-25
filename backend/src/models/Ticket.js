import mongoose from "mongoose";

const ticketSchema = new mongoose.Schema(
  {
    message: { type: String, required: true },
    category: String,
    priority: String,
    signals: [String],
    keywords: [String],
    confidence: Number,
  },
  { timestamps: true }
);

const Ticket = mongoose.model("Ticket", ticketSchema);

export default Ticket;