const BASE_URL = "http://localhost:5000";

export const evaluateDataset = async (dataset) => {
  const response = await fetch(`${BASE_URL}/evaluate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(dataset)
  });

  return response.json();
};