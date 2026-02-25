import { useState } from "react";

function TicketForm({ onSubmit, isLoading }) {
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    onSubmit(message);
    setMessage("");
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-xl rounded-2xl border border-gray-100">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">
        Submit Support Ticket
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <textarea
          rows="5"
          placeholder="Describe your issue clearly..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full p-4 rounded-xl border border-gray-300 
                     focus:outline-none focus:ring-2 focus:ring-blue-500 
                     focus:border-blue-500 transition-all resize-none"
        />

        <button
          type="submit"
          disabled={isLoading}
          className={`w-full py-3 rounded-xl font-medium text-white transition-all duration-200
            ${
              isLoading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700 active:scale-95"
            }`}
        >
          {isLoading ? "Analyzing..." : "Submit Ticket"}
        </button>
      </form>
    </div>
  );
}

export default TicketForm;