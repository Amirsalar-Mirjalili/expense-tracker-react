

import React, { useState } from 'react'; 
import './App.css'; 
import ExpenseItem from './components/Expenseltem.jsx';
import NewExpense from './components/NewExpense.jsx'; 


const DUMMY_EXPENSES = [
  { id: 1, title: 'خرید قهوه', amount: 5, date: new Date(2025, 9, 15) },
  { id: 2, title: 'اجاره ماهانه', amount: 1200, date: new Date(2025, 9, 1) },
  { id: 3, title: 'شارژ اینترنت', amount: 20, date: new Date(2025, 9, 17) },
];


function App() {
  
  const [expenses, setExpenses] = useState(DUMMY_EXPENSES); 

  
  const addExpenseHandler = (expense) => {
    
    setExpenses((prevExpenses) => {
 
      return [expense, ...prevExpenses]; 
    });
  };

  return (
    <div className="app-container">
      <h1>💰 برنامه مدیریت مخارج</h1>

      {/* استفاده از کامپوننت NewExpense و پاس دادن تابع به آن */}
      <NewExpense onAddExpense={addExpenseHandler} /> 

      <div className="expenses-list">
        {expenses.map((expense) => (
          <ExpenseItem 
            key={expense.id} 
            title={expense.title} 
            amount={expense.amount} 
            date={expense.date.toLocaleDateString('fa-IR')} 
          />
        ))}
      </div>
    </div>
  );
}

export default App;
