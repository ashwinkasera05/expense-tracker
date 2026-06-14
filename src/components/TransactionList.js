import React from 'react';

const ICONS = {
  Salary: '💼', Freelance: '💻', Business: '🏢',
  Investment: '📊', Food: '🍔', Rent: '🏠',
  Transport: '🚗', Shopping: '🛍', Bills: '📄',
  Health: '🏥', Entertainment: '🎬', Other: '💰',
};

function TransactionList({ transactions, onDelete }) {
  if (transactions.length === 0) {
    return (
      <div className="list-card">
        <div className="list-header">
          <p className="list-title">Transactions</p>
          <span className="count-badge">0</span>
        </div>
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <p>No transactions yet</p>
<p style={{ fontSize: '0.85rem', marginTop: '4px' }}>
  Add your first income or expense!
</p>
        </div>
      </div>
    );
  }

  return (
    <div className="list-card">
      <div className="list-header">
        <p className="list-title">Transactions</p>
        <span className="count-badge">{transactions.length}</span>
      </div>

      {transactions.map((t) => (
        <div key={t.id} className="transaction-item">
          <div className={`t-icon ${t.type}`}>
            {ICONS[t.category] || '💰'}
          </div>
          <div className="t-info">
            <p className="t-desc">{t.description}</p>
            <p className="t-meta">{t.category} · {t.date}</p>
          </div>
          <p className={`t-amount ${t.type}`}>
            {t.type === 'income' ? '+' : '-'}₹{t.amount.toLocaleString('en-IN')}
          </p>
          <button
            className="delete-btn"
            onClick={() => onDelete(t.id)}
            title="Delete"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}

export default TransactionList;