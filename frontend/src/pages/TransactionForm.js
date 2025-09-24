import React, { useState } from 'react';
import API from '../services/api';

const TransactionForm = ({ fetchTransactions }) => {
  const [type, setType] = useState('income');
  const [category, setCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post('/transactions', { type, category, amount, description });
      setType('income');
      setCategory('');
      setAmount('');
      setDescription('');
      fetchTransactions(); // refresh transactions
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <form className="transaction-form" onSubmit={handleSubmit}>
      <select value={type} onChange={(e) => setType(e.target.value)} required>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
      </select>

      <input
        type="text"
        placeholder="Category"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button type="submit">Add Transaction</button>
    </form>
  );
};

export default TransactionForm;
