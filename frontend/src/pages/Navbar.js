import React from "react";
import "./Navbar.css";

function Navbar({ onLogout }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo">💰 Finance Tracker</div>
      <div className="navbar-actions">
        <button className="nav-btn">🌙 Dark Mode</button>
        <button className="nav-btn logout" onClick={onLogout}>🚪 Logout</button>
      </div>
    </nav>
  );
}

export default Navbar;
