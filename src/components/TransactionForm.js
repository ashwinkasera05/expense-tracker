import React, { useState } from 'react';

const CATEGORIES = {
  income: ['Salary', 'Freelance', 'Business', 'Investment', 'Other'],
  expense: ['Food', 'Rent', 'Transport', 'Shopping', 'Bills', 'Health', 'Entertainment', 'Other'],
};

function TransactionForm({ onAdd }) {
  const [type, setType] = useState('income');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('Salary');
  const [error, setError] = useState('');

  const handleTypeChange = (t) => {
    setType(t);
    setCategory(CATEGORIES[t][0]);
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!description.trim()) { setError('Description daalo'); return; }
    if (!amount || isNaN(amount) || Number(amount) <= 0) { setError('Valid amount daalo'); return; }

    onAdd({
      id: Date.now(),
      type,
      description: description.trim(),
      amount: parseFloat(amount),
      category,
      date: new Date().toLocaleDateString('en-IN', {
        day: '2-digit', month: 'short', year: 'numeric',
      }),
    });

    setDescription('');
    setAmount('');
    setCategory(CATEGORIES[type][0]);
    setError('');
  };

  return (
    <div className="form-card">
      <p className="form-title">Add Transaction</p>

      <div className="type-toggle">
        <button
          className={`type-btn ${type === 'income' ? 'active income' : ''}`}
          onClick={() => handleTypeChange('income')}
          type="button"
        >
          ↑ Income
        </button>
        <button
          className={`type-btn ${type === 'expense' ? 'active expense' : ''}`}
          onClick={() => handleTypeChange('expense')}
          type="button"
        >
          ↓ Expense
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Description</label>
          <input
            className="form-input"
            type="text"
            placeholder="e.g. Monthly Salary"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Amount (₹)</label>
          <input
            className="form-input"
            type="number"
            placeholder="e.g. 5000"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            min="1"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Category</label>
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {CATEGORIES[type].map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {error && (
          <p style={{ color: '#EF4444', fontSize: '0.82rem', marginBottom: '0.75rem' }}>
            ⚠ {error}
          </p>
        )}

        <button className="submit-btn" type="submit">
          Add {type === 'income' ? 'Income' : 'Expense'}
        </button>
      </form>
    </div>
  );
}

export default TransactionForm;