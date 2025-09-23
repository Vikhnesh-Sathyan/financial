import React from "react";
import "./Sidebar.css";

function Sidebar({ setPage }) {
  return (
    <aside className="sidebar">
      <ul>
        <li onClick={() => setPage("dashboard")}>📊 Dashboard</li>
        <li onClick={() => setPage("transactions")}>💵 Transactions</li>
        <li onClick={() => setPage("reports")}>📈 Reports</li>
        <li onClick={() => setPage("settings")}>⚙️ Settings</li>
      </ul>
    </aside>
  );
}

export default Sidebar;
