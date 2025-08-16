import React from "react";

function LoanTracker({ loans }) {
  return (
    <div>
      {loans.length === 0 ? (
        <p>No loan applications yet.</p>
      ) : (
        <table border="1" cellPadding="5" style={{ borderCollapse: "collapse" }}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Amount</th>
              <th>Purpose</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {loans.map((loan, index) => (
              <tr key={index}>
                <td>{loan.name}</td>
                <td>{loan.amount}</td>
                <td>{loan.purpose}</td>
                <td>{loan.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default LoanTracker;
