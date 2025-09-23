import React from 'react';
import API from '../services/api';

const TransactionList = ({ transactions, fetchTransactions }) => {
  const handleDelete = async (id) => {
    try {
      await API.delete(`/transactions/${id}`);
      fetchTransactions();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <table>
      <thead>
        <tr>
          <th>Type</th><th>Category</th><th>Amount</th><th>Date</th><th>Actions</th>
        </tr>
      </thead>
      <tbody>
        {transactions.map(tx => (
          <tr key={tx._id}>
            <td>{tx.type}</td>
            <td>{tx.category}</td>
            <td>{tx.amount}</td>
            <td>{new Date(tx.date).toLocaleDateString()}</td>
            <td><button onClick={() => handleDelete(tx._id)}>Delete</button></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TransactionList;
