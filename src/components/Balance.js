import React from 'react';

function Balance({ balance }) {
  const cls =
    balance > 0 ? 'positive' : balance < 0 ? 'negative' : 'zero';

  return (
    <div className="balance-card">
      <p className="balance-label">Total Balance</p>
      <p className={`balance-amount ${cls}`}>
        {balance < 0 ? '-' : ''}₹{Math.abs(balance).toLocaleString('en-IN')}
      </p>
    </div>
  );
}

export default Balance;