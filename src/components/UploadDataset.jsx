import React, { useState } from "react";

const UploadDataset = ({ onSubmit }) => {
  const [input, setInput] = useState("");

  const handleSubmit = () => {
    try {
      const parsed = JSON.parse(input);
      onSubmit(parsed);
    } catch {
      alert("Invalid JSON");
    }
  };

  return (
    <div>
      <h3>Paste Dataset JSON</h3>
      <textarea
        rows="10"
        cols="50"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <br />
      <button onClick={handleSubmit}>Evaluate</button>
    </div>
  );
};

export default UploadDataset;