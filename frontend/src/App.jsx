import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import TicketForm from "./components/TicketForm";
import ResultPanel from "./components/ResultPanel";
import TicketList from "./components/TicketList";
import { getTickets, analyzeTicket } from "./services/api";

function App() {
  const [result, setResult] = useState(null);
  const queryClient = useQueryClient();


  const {
    data: tickets = [],
    isLoading: ticketsLoading,
  } = useQuery({
    queryKey: ["tickets"],
    queryFn: getTickets,
  });

  const mutation = useMutation({
    mutationFn: analyzeTicket,
    onSuccess: (data) => {
      setResult(data);
      queryClient.invalidateQueries(["tickets"]);
    },
  });

  const handleSubmit = (message) => {
    mutation.mutate(message);
  };

  return (
    <div style={{ maxWidth: "800px", margin: "auto" }}>
      <h1 className="text-3xl font-bold mb-6 text-gray-800 pl-60" >AI Ticket Triage</h1>

      <TicketForm
        onSubmit={handleSubmit}
        isLoading={mutation.isPending}
      />

      {mutation.isError && <p>Error analyzing ticket</p>}

      <ResultPanel result={result} />

      <TicketList
        tickets={tickets}
        isLoading={ticketsLoading}
      />
    </div>
  );
}

export default App;