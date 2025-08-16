import React, { useState } from "react";

function LoanForm({ addLoan }) {
  const [formData, setFormData] = useState({
    name: "",
    amount: "",
    purpose: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addLoan(formData);
    setFormData({ name: "", amount: "", purpose: "" });
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", maxWidth: "400px" }}>
      <input type="text" name="name" placeholder="Name" value={formData.name} onChange={handleChange} required />
      <input type="number" name="amount" placeholder="Loan Amount" value={formData.amount} onChange={handleChange} required />
      <input type="text" name="purpose" placeholder="Purpose" value={formData.purpose} onChange={handleChange} required />
      <button type="submit" style={{ marginTop: "10px" }}>Apply</button>
    </form>
  );
}

export default LoanForm;
