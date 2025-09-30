import React, { useState, useEffect } from "react";
import { getBudgets, addBudget, deleteBudget } from "../services/api";
import "./BudgetGoals.css"; // ✅ Import styles

const BudgetGoals = ({ transactions }) => {
  const [budgets, setBudgets] = useState([]);
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");

  // Fetch budgets on mount
  useEffect(() => {
    fetchBudgets();
  }, []);

  const fetchBudgets = async () => {
    try {
      const res = await getBudgets();
      setBudgets(res.data || []);
    } catch (err) {
      console.error("Failed to fetch budgets:", err);
    }
  };

  const handleAddBudget = async () => {
    if (category.trim() && amount > 0) {
      try {
        const newBudget = { category: category.trim(), limit: Number(amount) };

        // ✅ Add to backend
        const res = await addBudget(newBudget);

        // ✅ Update state without duplicates
        setBudgets((prev) => [
          ...prev.filter((b) => b._id !== res.data._id),
          res.data,
        ]);

        setCategory("");
        setAmount("");
      } catch (error) {
        console.error("Failed to add budget:", error);
        alert("Error adding budget. Please try again.");
      }
    } else {
      alert("Please enter a valid category and amount.");
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteBudget(id);
      setBudgets((prev) => prev.filter((b) => b._id !== id)); // ✅ remove instantly
    } catch (err) {
      console.error("Failed to delete budget:", err);
    }
  };

  // ✅ Correct: only sum "expense" transactions in this category
  const calculateSpending = (cat) => {
    return transactions
      .filter((tx) => tx.type === "expense" && tx.category === cat)
      .reduce((sum, tx) => sum + tx.amount, 0);
  };

  return (
    <div className="budget-container">
      <h2 className="budget-title">🎯 Budget Goals</h2>

      {/* Add budget */}
      <div className="budget-inputs">
        <input
          type="text"
          placeholder="Category (e.g., Food)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <input
          type="number"
          placeholder="Max Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button onClick={handleAddBudget}>Set Budget</button>
      </div>

      {/* Show budgets */}
      {budgets.length === 0 ? (
        <p className="empty-message">No budgets set yet.</p>
      ) : (
        <div className="budget-list">
          {budgets.map((budget) => {
            const spent = calculateSpending(budget.category);
            const percent = Math.min((spent / budget.limit) * 100, 100);
            const exceeded = spent > budget.limit;

            return (
              <div key={budget._id} className="budget-card">
                <div className="budget-header">
                  <strong>{budget.category}</strong>
                  {exceeded && <span className="exceeded">🚨 Exceeded!</span>}
                </div>
                <p>
                  Budget: <span className="amount">₹{budget.limit}</span> | Spent:{" "}
                  <span className="amount">{spent}</span>
                </p>
                <div className="progress-bar">
                  <div
                    className={`progress-fill ${exceeded ? "exceeded-bar" : "ok-bar"}`}
                    style={{ width: `${percent}%` }}
                  ></div>
                </div>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(budget._id)}
                >
                  ❌ Delete
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default BudgetGoals;
