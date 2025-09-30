import React, { useState, useEffect } from "react";
import API from "../services/api";
import TransactionForm from "./TransactionForm";
import TransactionList from "./TransactionList";
import { Line, Pie } from "react-chartjs-2";
import Analytics from "../pages/Analytics";
import BudgetGoals from "./Budgetgoals";


import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
} from "chart.js";
import "./Dashboard.css";

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement
);

const Navbar = ({ darkMode, setDarkMode, onLogout }) => (
  <nav className="navbar">
    <div className="navbar-left">
      <span className="logo">💰 Finance Tracker</span>
    </div>
    <div className="navbar-right">
      <button
        className="nav-btn dark-btn"
        onClick={() => setDarkMode(!darkMode)}
      >
        {darkMode ? "☀ Light" : "🌙 Dark"}
      </button>
      <button className="nav-btn logout-btn" onClick={onLogout}>
        Logout
      </button>
    </div>
  </nav>
);

const Sidebar = ({ page, setPage }) => (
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
        className={page === "analytics" ? "active" : ""}
        onClick={() => setPage("analytics")}
      >
        📊 Analytics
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

const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ income: 0, expense: 0, balance: 0 });
  const [darkMode, setDarkMode] = useState(false);
  const [page, setPage] = useState("dashboard");

  const fetchTransactions = async () => {
    try {
      const res = await API.get("/transactions");
      setTransactions(res.data || []);
      calculateSummary(res.data || []);
    } catch (err) {
      console.error(
        "Error fetching transactions:",
        err.response?.data || err.message
      );
    }
  };

  const calculateSummary = (txs) => {
    const income = txs
      .filter((t) => t.type === "income")
      .reduce((a, t) => a + Number(t.amount), 0);
    const expense = txs
      .filter((t) => t.type === "expense")
      .reduce((a, t) => a + Number(t.amount), 0);
    setSummary({ income, expense, balance: income - expense });
  };

  useEffect(() => {
    fetchTransactions();
  }, []);

  // 📊 Charts
  const months = [...Array(12).keys()].map((m) =>
    new Date(0, m).toLocaleString("default", { month: "short" })
  );

  const monthlyData = months.map((_, i) => {
    const monthTransactions = transactions.filter(
      (tx) => new Date(tx.date).getMonth() === i
    );
    return monthTransactions.reduce(
      (acc, tx) =>
        tx.type === "income" ? acc + Number(tx.amount) : acc - Number(tx.amount),
      0
    );
  });

  const categoryData = {};
  transactions.forEach((tx) => {
    const key = tx.category || "Uncategorized";
    categoryData[key] = (categoryData[key] || 0) + Number(tx.amount || 0);
  });

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  };

  return (
    <div className={`app-shell ${darkMode ? "dark" : ""}`}>
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onLogout={handleLogout}
      />

      <Sidebar page={page} setPage={setPage} />

      <main className="main-content">
        {page === "profile" && (
          <div className="page-placeholder">
            <h2>👤 Profile</h2>
            <p>
              <strong>Name:</strong>{" "}
              {JSON.parse(localStorage.getItem("user"))?.name}
            </p>
            <p>
              <strong>Email:</strong>{" "}
              {JSON.parse(localStorage.getItem("user"))?.email}
            </p>
          </div>
        )}

        {page === "dashboard" && (
          <div className="dashboard-content">
            <h2 className="dashboard-title">📊 Finance Dashboard</h2>

            {/* Summary */}
            <div className="summary">
              <div className="card income">Income: ₹{summary.income}</div>
              <div className="card expense">Expense: ₹{summary.expense}</div>
              <div className="card balance">Balance: ₹{summary.balance}</div>
            </div>

            {/* Transactions */}
            <div className="transaction-section">
              <TransactionForm fetchTransactions={fetchTransactions} />
              <TransactionList
                transactions={transactions}
                fetchTransactions={fetchTransactions}
              />
            </div>

            {/* Charts */}
            <div className="charts">
              <div className="chart-box">
                <h3>📈 Monthly Trend</h3>
                <Line
                  data={{
                    labels: months,
                    datasets: [
                      {
                        label: "Monthly Balance",
                        data: monthlyData,
                        borderColor: "#2b6cb0",
                        backgroundColor: "rgba(59,130,246,0.12)",
                        tension: 0.3,
                      },
                    ],
                  }}
                />
              </div>

              <div className="chart-box">
                <h3>🛒 Category-wise Spending</h3>
                <Pie
                  data={{
                    labels: Object.keys(categoryData),
                    datasets: [
                      {
                        label: "Amount",
                        data: Object.values(categoryData),
                        backgroundColor: [
                          "#ef4444",
                          "#3b82f6",
                          "#10b981",
                          "#f59e0b",
                          "#8b5cf6",
                        ],
                      },
                    ],
                  }}
                />
              </div>
            </div>
          </div>
        )}

        {page === "transactions" && (
          <div className="page-placeholder">
            <h2>💵 Transactions</h2>
            <TransactionForm fetchTransactions={fetchTransactions} />
            <TransactionList
              transactions={transactions}
              fetchTransactions={fetchTransactions}
            />
          </div>
        )}

        {page === "reports" && (
          <div className="page-placeholder">
            <h2>📈 Reports</h2>
            <p>Reports & export options go here (CSV / PDF / filters).</p>
          </div>
        )}

       {page === "analytics" && (
       <>
    <Analytics transactions={transactions} summary={summary} />
    <BudgetGoals
      userId={JSON.parse(localStorage.getItem("user"))?._id}
      transactions={transactions}
       />
      </>
      )}
      </main>
    </div>
  );
};

export default Dashboard;
