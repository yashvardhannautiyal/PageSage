import { useState } from "react";
import Navbar from "./components/Navbar.jsx";

export default function App() {
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    if (!question.trim()) return;
    setLoading(true);
    setError("");
    setResult(null);
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ question }),
      });
      if (!res.ok) throw new Error("Request failed");
      setResult(await res.json());
    } catch {
      setError("Could not get an answer. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <Navbar />
      <h1>PageSage</h1>
      <form onSubmit={handleSubmit}>
        <input value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="Ask about your PDF" />
        <button disabled={loading}>{loading ? "Searching..." : "Submit"}</button>
      </form>
      {error && <p>{error}</p>}
      {result && (
        <>
          <p style={{ whiteSpace: "pre-wrap" }}>{result.answer}</p>
          {result.page && <small>Top match: page {result.page}</small>}
        </>
      )}
    </main>
  );
}