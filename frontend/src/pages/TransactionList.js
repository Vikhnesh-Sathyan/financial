import React, { useState } from "react";
import jsPDF from "jspdf";

const TransactionList = ({ transactions, fetchTransactions }) => {
  const [month, setMonth] = useState("");
  const [year, setYear] = useState("");
  const [search, setSearch] = useState("");

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5001/api/transactions/${id}`, {
        method: "DELETE",
      });
      fetchTransactions();
    } catch (err) {
      console.error("Delete failed", err);
    }
  };

  // ✅ Export to CSV
  const exportToCSV = () => {
    const headers = ["Type,Category,Amount,Date"];
    const rows = transactions.map(
      (tx) =>
        `${tx.type},${tx.category},${tx.amount},${new Date(
          tx.date
        ).toLocaleDateString()}`
    );
    const csvContent = [headers, ...rows].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "transactions.csv";
    link.click();
  };

  // ✅ Export to PDF
  const exportToPDF = () => {
    const doc = new jsPDF();
    doc.text("Transactions", 10, 10);
    transactions.forEach((tx, i) => {
      doc.text(
        `${tx.type} | ${tx.category} | ₹${tx.amount} | ${new Date(
          tx.date
        ).toLocaleDateString()}`,
        10,
        20 + i * 10
      );
    });
    doc.save("transactions.pdf");
  };

  // ✅ Filtering by month/year
  const filteredTx = transactions.filter((tx) => {
    const d = new Date(tx.date);
    return (
      (!month || d.getMonth() === parseInt(month)) &&
      (!year || d.getFullYear() === parseInt(year))
    );
  });

  // ✅ Searching by category
  const searchedTx = filteredTx.filter((tx) =>
    tx.category.toLowerCase().includes(search.toLowerCase())
  );

  // ✅ Recurring transactions example (you can extend)
  const recurringCategories = ["Rent", "EMI", "Subscription"];

  return (
    <div>
      {/* 🔍 Filters & Actions */}
      <div style={{ marginBottom: "1rem" }}>
        <select value={month} onChange={(e) => setMonth(e.target.value)}>
          <option value="">All Months</option>
          {Array.from({ length: 12 }).map((_, i) => (
            <option key={i} value={i}>
              {new Date(0, i).toLocaleString("default", { month: "long" })}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
          style={{ marginLeft: "10px" }}
        />

        <input
          type="text"
          placeholder="Search by Category"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ marginLeft: "10px" }}
        />

        <button onClick={exportToCSV} style={{ marginLeft: "10px" }}>
          Export CSV
        </button>
        <button onClick={exportToPDF} style={{ marginLeft: "10px" }}>
          Export PDF
        </button>
      </div>

      {/* ✅ Transactions Table */}
      <table className="transaction-table">
        <thead>
          <tr>
            <th>Type</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Recurring?</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {searchedTx.map((tx) => (
            <tr key={tx._id}>
              <td>{tx.type}</td>
              <td>{tx.category}</td>
              <td>₹{tx.amount}</td>
              <td>{new Date(tx.date).toLocaleDateString()}</td>
              <td>{recurringCategories.includes(tx.category) ? "Yes" : "No"}</td>
              <td>
                <button onClick={() => handleDelete(tx._id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionList;
