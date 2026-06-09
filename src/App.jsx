import { useState } from "react";
import { evaluateDataset } from "./services/api";
import "./App.css";

function App() {
  const [dataset, setDataset] = useState("");
  const [results, setResults] = useState([]);
  const [averageScore, setAverageScore] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleEvaluate = async () => {
    try {
      setLoading(true);
      setError("");

      const data = JSON.parse(dataset);
      const res = await evaluateDataset(data);

      if (res.error) {
        setError(res.error);
      } else {
        setResults(res.results);
        setAverageScore(res.average_score);
      }

    } catch (err) {
      setError("Invalid JSON or server error");
    } finally {
      setLoading(false);
    }
  };

  const failedCount = results.filter(r => r.score < 1).length;

  return (
    <div className="app-container">
      <h1 className="title">Prompt Evaluation System</h1>

      <div className="card">
        <textarea
          placeholder="Paste dataset JSON..."
          value={dataset}
          onChange={(e) => setDataset(e.target.value)}
        />

        <button onClick={handleEvaluate}>Evaluate</button>

        {loading && <div className="loader">Loading...</div>}

        {error && <div className="error">{error}</div>}

        {averageScore !== null && (
          <div className="score">
            Average Score: {averageScore} <br />
            Failed Cases: {failedCount}
          </div>
        )}

        {results.length > 0 && (
          <table>
            <thead>
              <tr>
                <th>Question</th>
                <th>Expected</th>
                <th>Predicted</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r, i) => (
                <tr key={i} className={r.score === 1 ? "" : "row-fail"}>
                  <td>{r.question}</td>
                  <td>{r.expected}</td>
                  <td>{r.predicted}</td>
                  <td className={r.score === 1 ? "correct" : "incorrect"}>
                    {r.score === 1 ? "✔ Pass" : "✘ Fail"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default App;