import React, { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  LineChart,
  Line,
  ResponsiveContainer,
  Legend,
} from "recharts";

const Analytics = ({ transactions }) => {
  // 🔹 Biggest spending category (only expenses)
  const biggestCategory = useMemo(() => {
    const categoryTotals = {};
    transactions
      .filter((tx) => tx.type === "expense")
      .forEach((tx) => {
        categoryTotals[tx.category] =
          (categoryTotals[tx.category] || 0) + tx.amount;
      });

    let maxCategory = null;
    let maxAmount = 0;
    for (const [cat, amt] of Object.entries(categoryTotals)) {
      if (amt > maxAmount) {
        maxCategory = cat;
        maxAmount = amt;
      }
    }
    return { category: maxCategory, amount: maxAmount };
  }, [transactions]);

  // 🔹 Monthly data for income, expense, savings
  const monthlyData = useMemo(() => {
    const map = {};
    transactions.forEach((tx) => {
      const date = new Date(tx.date);
      const key = `${date.getFullYear()}-${date.getMonth() + 1}`;
      if (!map[key]) map[key] = { month: key, income: 0, expense: 0 };
      if (tx.type === "income") map[key].income += tx.amount;
      else map[key].expense += tx.amount;
    });

    return Object.values(map).map((val) => ({
      ...val,
      savings: val.income - val.expense,
    }));
  }, [transactions]);

  // 🔹 % change from last month
  const lastTwo = monthlyData.slice(-2);
  let percentChange = null;
  if (lastTwo.length === 2) {
    const [prev, curr] = lastTwo;
    if (prev.savings !== 0) {
      percentChange = (
        ((curr.savings - prev.savings) / prev.savings) *
        100
      ).toFixed(2);
    }
  }

  return (
    <div style={{ padding: "2rem" }}>
      <h2>📊 Analytics</h2>

      {/* Biggest spending */}
      <div style={{ marginBottom: "2rem" }}>
        <h3>💸 Biggest Spending Category</h3>
        {biggestCategory.category ? (
          <p>
            {biggestCategory.category} — ₹{biggestCategory.amount}
          </p>
        ) : (
          <p>No expenses yet.</p>
        )}
      </div>

      {/* Savings trend line chart */}
      <div style={{ marginBottom: "2rem", height: 300 }}>
        <h3>📈 Monthly Savings Trend</h3>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="savings" stroke="#8884d8" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Income vs Expense bar chart */}
      <div style={{ marginBottom: "2rem", height: 300 }}>
        <h3>📊 Income vs Expense (per month)</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="income" fill="#4caf50" />
            <Bar dataKey="expense" fill="#f44336" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* % Change */}
      <div>
        <h3>📉 % Change from Last Month</h3>
        {percentChange !== null ? (
          <p>{percentChange}%</p>
        ) : (
          <p>Not enough data.</p>
        )}
      </div>
    </div>
  );
};

export default Analytics;
