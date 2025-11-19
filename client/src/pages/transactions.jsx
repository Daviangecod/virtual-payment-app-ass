import React, { useEffect, useState } from 'react';

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [userId, setUserId] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    fetch('http://localhost:5000/api/transactions')
      .then(res => res.json())
      .then(data => setTransactions(data))
      .catch(err => console.error(err));
  }, []);

  const addTransaction = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, amount, description }),
      });
      const data = await res.json();
      alert(data.message);
      setTransactions([...transactions, { userId, amount, description }]);
    } catch (error) {
      console.error(error);
    }
  };

  const viewUserTransactions = async () => {
    try {
      const res = await fetch(`http://localhost:5000/api/transactions/user/${userId}`);
      const data = await res.json();
      setTransactions(data);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-2xl font-bold mb-4">Transactions</h2>

      <form onSubmit={addTransaction} className="space-y-4 mb-6">
        <input
          type="text"
          placeholder="User ID"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
          className="border px-3 py-2 rounded w-full"
        />
        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          className="border px-3 py-2 rounded w-full"
        />
        <input
          type="text"
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="border px-3 py-2 rounded w-full"
        />
        <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded">
          Add Transaction
        </button>
      </form>

      <button
        onClick={viewUserTransactions}
        className="bg-purple-600 text-white px-4 py-2 rounded mb-4"
      >
        View Transactions for User
      </button>

      <ul>
        {transactions.map((tx, index) => (
          <li key={index} className="border-b py-2">
            User: {tx.user_id || tx.userId}, Amount: {tx.amount}, Desc: {tx.description}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Transactions;
