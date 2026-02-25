function ResultPanel({ result }) {
  if (!result) return null;

  return (
    <div style={{ marginTop: "20px", border: "1px solid #ccc", padding: "10px" }}>
      <h3>Analysis Result</h3>
      <p><strong>Category:</strong> {result.category}</p>
      <p><strong>Priority:</strong> {result.priority}</p>
      <p><strong>Confidence:</strong> {result.confidence}</p>
      <p><strong>Signals:</strong> {result.signals?.join(", ")}</p>
      <p><strong>Keywords:</strong> {result.keywords?.join(", ")}</p>
    </div>
  );
}

export default ResultPanel;