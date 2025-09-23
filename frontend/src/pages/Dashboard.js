import React, { useState, useEffect } from 'react';
import API from '../services/api';
import TransactionForm from './TransactionForm';
import TransactionList from './TransactionList';
import { Line, Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement);

const Dashboard = () => {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({ income: 0, expense: 0, balance: 0 });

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
      <h2>Dashboard</h2>
      <div>
        <div>Income: ₹{summary.income}</div>
        <div>Expense: ₹{summary.expense}</div>
        <div>Balance: ₹{summary.balance}</div>
      </div>

      <TransactionForm fetchTransactions={fetchTransactions} />
      <TransactionList transactions={transactions} fetchTransactions={fetchTransactions} />

      <div style={{ width: '500px', marginTop: '30px' }}>
        <h3>Monthly Trend</h3>
        <Line data={{
          labels: months,
          datasets: [{ label: 'Monthly Balance', data: monthlyData, borderColor: 'blue', backgroundColor: 'lightblue', tension: 0.3 }]
        }} />
      </div>

      <div style={{ width: '500px', marginTop: '30px' }}>
        <h3>Category-wise Spending</h3>
        <Pie data={{
          labels: Object.keys(categoryData),
          datasets: [{ label: 'Amount', data: Object.values(categoryData), backgroundColor: ['red','blue','green','orange','purple'] }]
        }} />
      </div>
    </div>
  );
};

export default Dashboard;
