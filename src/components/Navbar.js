import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css"; // we’ll style it separately

function Navbar() {
  return (
    <nav className="navbar">
      <h1>EmpowerSMMEs</h1>
    <div className="links">
  <Link to="/">Dashboard</Link>
  <Link to="/financial-system">Financial System</Link>
  <Link to="/marketplace">Marketplace</Link>
  <Link to="/training">Training</Link>
</div>

    </nav>
  );
}

export default Navbar;
