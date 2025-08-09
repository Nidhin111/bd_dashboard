import React, { useState, useEffect } from "react";
import { API_URL } from "./config";

function App() {
  const [data, setData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!API_URL) {
      console.warn("API_URL not set, using mock data");
      setData({
        paymentDelayDistribution: [
          { name: "Carrier A", delayedSlabs: { _0_5_Days: 12, _6_10_Days: 5, _11_15_Days: 3, _15_plus_Days: 1 } },
          { name: "Carrier B", delayedSlabs: { _0_5_Days: 8, _6_10_Days: 4, _11_15_Days: 2, _15_plus_Days: 0 } }
        ]
      });
      return;
    }

    fetch(`${API_URL}?action=getDashboardData`)
      .then(res => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then(json => setData(json))
      .catch(err => setError(err.message));
  }, []);

  if (error) return <div style={{ color: "red" }}>Error: {error}</div>;
  if (!data) return <div>Loading...</div>;

  return (
    <div style={{ padding: "20px", fontFamily: "Roboto, Arial, sans-serif" }}>
      <h1>Dashboard</h1>
      <pre style={{ background: "#f4f4f4", padding: "10px", borderRadius: "5px" }}>
        {JSON.stringify(data, null, 2)}
      </pre>
    </div>
  );
}

export default App;
