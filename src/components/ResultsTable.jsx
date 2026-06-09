import React from "react";

const ResultsTable = ({ data }) => {
  return (
    <table border="1">
      <thead>
        <tr>
          <th>Question</th>
          <th>Expected</th>
          <th>Predicted</th>
          <th>Score</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item, index) => (
          <tr key={index}>
            <td>{item.question}</td>
            <td>{item.expected}</td>
            <td>{item.predicted}</td>
            <td>{item.score}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default ResultsTable;