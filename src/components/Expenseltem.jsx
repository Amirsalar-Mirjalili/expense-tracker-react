

import React from 'react';

function ExpenseItem({ title, amount, date }) {
  return (
    <div className="expense-item">
      <h2>{title}</h2>
      <p className="expense-amount">${amount}</p>
      <p className="expense-date">تاریخ: {date}</p>
    </div>
  );
}

export default ExpenseItem;
