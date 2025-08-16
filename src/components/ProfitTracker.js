import React, { useState } from "react";

function ProfitTracker() {
  const [revenue, setRevenue] = useState("");
  const [expenses, setExpenses] = useState("");
  const [profit, setProfit] = useState(null);

  const calculateProfit = () => {
    const rev = parseFloat(revenue);
    const exp = parseFloat(expenses);
    if (!isNaN(rev) && !isNaN(exp)) {
      setProfit(rev - exp);
    } else {
      setProfit(null);
    }
  };

  return (
    <div style={{ maxWidth: "400px", display: "flex", flexDirection: "column" }}>
      <input
        type="number"
        placeholder="Revenue"
        value={revenue}
        onChange={(e) => setRevenue(e.target.value)}
        style={{ marginBottom: "10px" }}
      />
      <input
        type="number"
        placeholder="Expenses"
        value={expenses}
        onChange={(e) => setExpenses(e.target.value)}
        style={{ marginBottom: "10px" }}
      />
      <button onClick={calculateProfit}>Calculate Profit</button>
      {profit !== null && <p style={{ marginTop: "10px" }}>Net Profit: {profit}</p>}
    </div>
  );
}

export default ProfitTracker;
