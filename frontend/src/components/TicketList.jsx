function TicketList({ tickets, isLoading }) {
  if (isLoading) {
    return (
      <div className="mt-6 text-center text-gray-500 animate-pulse">
        Loading tickets...
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto mt-10 bg-white shadow-xl rounded-2xl border border-gray-100 p-6">
      <h3 className="text-2xl font-semibold mb-6 text-gray-800">
        Previous Tickets
      </h3>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left text-gray-700 text-sm uppercase tracking-wider">
              <th className="p-3">Message</th>
              <th className="p-3">Category</th>
              <th className="p-3">Priority</th>
              <th className="p-3">Confidence</th>
              <th className="p-3">Keywords</th>
            </tr>
          </thead>

          <tbody>
            {tickets.map((ticket) => (
              <tr
                key={ticket._id}
                className="border-b hover:bg-gray-50 transition"
              >
                <td className="p-3 text-gray-700">{ticket.message}</td>

                <td className="p-3">
                  <span className="px-3 py-1 text-sm rounded-full bg-blue-100 text-blue-700">
                    {ticket.category}
                  </span>
                </td>

                <td className="p-3">
                  <span
                    className={`px-3 py-1 text-sm rounded-full font-medium ${
                      ticket.priority === "High"
                        ? "bg-red-100 text-red-700"
                        : ticket.priority === "Medium"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    {ticket.priority}
                  </span>
                </td>

                <td className="p-3">
                  <span className="px-3 py-1 text-sm rounded-full bg-gray-100 text-gray-700">
                    {ticket.confidence}
                  </span>
                </td>
                <td className="p-3">
                  <span className="px-3 py-1 text-sm rounded-full bg-gray-100 text-gray-700">
                    {ticket.keywords?.join(", ")}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {tickets.length === 0 && (
          <div className="text-center py-6 text-gray-500">
            No tickets submitted yet.
          </div>
        )}
      </div>
    </div>
  );
}

export default TicketList;