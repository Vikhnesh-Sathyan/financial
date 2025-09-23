import React, { useState, useEffect } from 'react';
import API from '../services/api';
import TransactionForm from './TransactionForm';
import TransactionList from './TransactionList';
import { Line, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement
} from 'chart.js';
import './Dashboard.css';
import './Navbar.css';
import './Sidebar.css';

// Register chart.js components
ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement);

// Navbar Component
const Navbar = ({ onLogout }) => (
  <nav className="navbar">
    <div className="navbar-logo">💰 Finance Tracker</div>
    <div className="navbar-actions">
      <button className="nav-btn">🌙 Dark Mode</button>
      <button className="nav-btn logout" onClick={onLogout}>🚪 Logout</button>
    </div>
  </nav>
);

// Sidebar Component
const Sidebar = ({ setPage }) => (
  <aside className="sidebar">
    <ul>
      <li onClick={() => setPage("dashboard")}>📊 Dashboard</li>
      <li onClick={() => setPage("transactions")}>💵 Transactions</li>
      <li onClick={() => setPage("reports")}>📈 Reports</li>
      <li onClick={() => setPage("settings")}>⚙️ Settings</li>
    </ul>
  </aside>
);

const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ income: 0, expense: 0, balance: 0 });
  const [page, setPage] = useState("dashboard");

  const fetchTransactions = async () => {
    try {
      const res = await API.get('/transactions');
      setTransactions(res.data);
      calculateSummary(res.data);
    } catch (err) {
      console.error("❌ Error fetching transactions:", err.response?.data || err.message);
    }
  };

  const calculateSummary = (transactions) => {
    const income = transactions.filter(tx => tx.type === 'income').reduce((acc, tx) => acc + tx.amount, 0);
    const expense = transactions.filter(tx => tx.type === 'expense').reduce((acc, tx) => acc + tx.amount, 0);
    setSummary({ income, expense, balance: income - expense });
  };

  useEffect(() => { fetchTransactions(); }, []);

  // Charts
  const months = [...Array(12).keys()].map(m => new Date(0, m).toLocaleString('default', { month: 'short' }));
  const monthlyData = months.map((_, i) => {
    const monthTransactions = transactions.filter(tx => new Date(tx.date).getMonth() === i);
    return monthTransactions.reduce((acc, tx) => tx.type === 'income' ? acc + tx.amount : acc - tx.amount, 0);
  });

  const categoryData = {};
  transactions.forEach(tx => categoryData[tx.category] = (categoryData[tx.category] || 0) + tx.amount);

  return (
    <div>
      <Navbar onLogout={() => alert("Logged out!")} />
      <div style={{ display: "flex" }}>
        <Sidebar setPage={setPage} />
        <main style={{ marginLeft: "220px", padding: "20px", flex: 1 }}>
          {page === "dashboard" && (
            <div className="dashboard">
              <h2 className="dashboard-title">📊 Finance Dashboard</h2>

              {/* Summary */}
              <div className="summary">
                <div className="card income">Income: ₹{summary.income}</div>
                <div className="card expense">Expense: ₹{summary.expense}</div>
                <div className="card balance">Balance: ₹{summary.balance}</div>
              </div>

              {/* Transaction Section */}
              <div className="transaction-section">
                <TransactionForm fetchTransactions={fetchTransactions} />
                <TransactionList transactions={transactions} fetchTransactions={fetchTransactions} />
              </div>

              {/* Charts */}
              <div className="charts">
                <div className="chart-box">
                  <h3>📈 Monthly Trend</h3>
                  <Line data={{
                    labels: months,
                    datasets: [{
                      label: 'Monthly Balance',
                      data: monthlyData,
                      borderColor: 'blue',
                      backgroundColor: 'lightblue',
                      tension: 0.3
                    }]
                  }} />
                </div>

                <div className="chart-box">
                  <h3>🛒 Category-wise Spending</h3>
                  <Pie data={{
                    labels: Object.keys(categoryData),
                    datasets: [{
                      label: 'Amount',
                      data: Object.values(categoryData),
                      backgroundColor: ['red','blue','green','orange','purple']
                    }]
                  }} />
                </div>
              </div>
            </div>
          )}

          {page === "transactions" && <h2>💵 Transactions Page</h2>}
          {page === "reports" && <h2>📈 Reports Page</h2>}
          {page === "settings" && <h2>⚙️ Settings Page</h2>}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
