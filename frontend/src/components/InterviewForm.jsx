import React, { useState } from "react";
import axios from "axios";

function InterviewForm() {
  const [question, setQuestion] = useState("");
  const [suggestion, setSuggestion] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:8000/ask", { question });
      setSuggestion(res.data.suggestion || res.data.error);
    } catch (error) {
      setSuggestion("Error: " + error.message);
    }
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <textarea
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Enter interview question..."
          rows={4}
          cols={50}
        />
        <br />
        <button type="submit">Get Suggestions</button>
      </form>
      {suggestion && (
        <div style={{ marginTop: "20px", color: "blue" }}>
          <h3>AI Suggestion:</h3>
          <p>{suggestion}</p>
        </div>
      )}
    </div>
  );
}

export default InterviewForm;
