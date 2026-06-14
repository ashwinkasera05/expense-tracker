import React from 'react';

function Summary({ income, expense }) {
  return (
    <div className="summary-grid">
      <div className="summary-card">
        <div className="summary-icon income">📈</div>
        <div>
          <p className="summary-label">Total Income</p>
          <p className="summary-amount income">
            ₹{income.toLocaleString('en-IN')}
          </p>
        </div>
      </div>
      <div className="summary-card">
        <div className="summary-icon expense">📉</div>
        <div>
          <p className="summary-label">Total Expense</p>
          <p className="summary-amount expense">
            ₹{expense.toLocaleString('en-IN')}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Summary;