import React, { useState } from "react";
import LoanForm from "../components/LoanForm";
import LoanTracker from "../components/LoanTracker";
import ProfitTracker from "../components/ProfitTracker";
import IncomeProjection from "../components/IncomeProjection";
import "./FinancialSystem.css";


function FinancialSystem() {
  const [loans, setLoans] = useState([]); // store loan applications

  const addLoan = (loan) => {
    setLoans([...loans, { ...loan, status: "Pending" }]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Financial Aid System</h2>

      <section style={{ marginTop: "20px" }}>
        <h3>Apply for a Loan</h3>
        <LoanForm addLoan={addLoan} />
      </section>

      <section style={{ marginTop: "20px" }}>
        <h3>Loan Tracker</h3>
        <LoanTracker loans={loans} />
      </section>

      <section style={{ marginTop: "20px" }}>
        <h3>Profit Tracker</h3>
        <ProfitTracker />
      </section>

      <section style={{ marginTop: "20px" }}>
        <h3>Income Projections</h3>
        <IncomeProjection />
      </section>
    </div>
  );
}

export default FinancialSystem;
