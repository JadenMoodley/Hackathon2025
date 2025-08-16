import React, { useState } from "react";
import IncomeChart from "./IncomeChart";

function IncomeProjection() {
  const [history, setHistory] = useState([{ month: "Jan", income: 1000 }]);
  const [monthlyGrowth, setMonthlyGrowth] = useState("");
  const [newMonth, setNewMonth] = useState("");
  const [newIncome, setNewIncome] = useState("");
  const [chartData, setChartData] = useState([]);

  const addMonth = () => {
    if (newMonth && newIncome) {
      const updated = [...history, { month: newMonth, income: parseFloat(newIncome) }];
      setHistory(updated);
      setNewMonth("");
      setNewIncome("");
    }
  };

  const calculateProjection = () => {
    const growth = parseFloat(monthlyGrowth) / 100;
    const projected = history.map((item, index) => {
      let projIncome = item.income;
      for (let i = 0; i < index; i++) {
        projIncome += projIncome * growth;
      }
      return { ...item, projected: projIncome.toFixed(2) };
    });
    setChartData(projected);
  };

  return (
    <div style={{ marginTop: "10px" }}>
      <h4>Enter Historical Data</h4>
      <input placeholder="Month" value={newMonth} onChange={(e) => setNewMonth(e.target.value)} />
      <input placeholder="Income" value={newIncome} onChange={(e) => setNewIncome(e.target.value)} />
      <button onClick={addMonth}>Add Month</button>

      <h4>Monthly Growth (%)</h4>
      <input type="number" placeholder="Monthly Growth" value={monthlyGrowth} onChange={(e) => setMonthlyGrowth(e.target.value)} />
      <button onClick={calculateProjection}>Generate Projection</button>

      {chartData.length > 0 && <IncomeChart data={chartData} />}
    </div>
  );
}

export default IncomeProjection;
