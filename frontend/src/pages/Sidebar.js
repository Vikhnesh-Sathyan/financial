import React from "react";
import "./Sidebar.css";

function Sidebar({ page, setPage }) {
  return (
    <aside className="sidebar">
      <ul>
        <li
          className={page === "dashboard" ? "active" : ""}
          onClick={() => setPage("dashboard")}
        >
          📊 Dashboard
        </li>
        <li
          className={page === "transactions" ? "active" : ""}
          onClick={() => setPage("transactions")}
        >
          💵 Transactions
        </li>
        <li
          className={page === "reports" ? "active" : ""}
          onClick={() => setPage("reports")}
        >
          📈 Reports
        </li>
        <li
          className={page === "settings" ? "active" : ""}
          onClick={() => setPage("settings")}
        >
          ⚙️ Settings
        </li>
       <li 
  className={page === "profile" ? "active" : ""} 
  onClick={() => setPage("profile")}
>
  👤 Profile
</li>

      </ul>
    </aside>
  );
}

export default Sidebar;
