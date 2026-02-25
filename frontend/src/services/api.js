import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000",
});

export const analyzeTicket = async (message) => {
  const { data } = await API.post("/tickets/analyze", { message });
  return data;
};

export const getTickets = async () => {
  const { data } = await API.get("/tickets");
  return data;
};