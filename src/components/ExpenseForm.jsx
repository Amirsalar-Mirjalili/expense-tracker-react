
// ...
const ExpenseForm = () => {
};

export default ExpenseForm;

const submitHandler = (event) => {
  event.preventDefault();

  const expenseData = {
    title: enteredTitle,
    amount: +enteredAmount, 
    date: new Date(enteredDate),
  };

  props.onSaveExpenseData(expenseData);

  
  setEnteredTitle('');
  setEnteredAmount('');
  setEnteredDate('');
};
// ...
