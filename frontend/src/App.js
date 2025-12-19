import "./App.css";
import { useEffect, useState } from "react";
import axios from "axios";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

function App() {
  const [expenses, setExpenses] = useState([]);

  const fetchExpenses = async () => {
    const res = await axios.get("http://localhost:5000/api/expenses");
    setExpenses(res.data);
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  // ✅ calculate total
  const totalAmount = expenses.reduce((sum, exp) => {
    return sum + exp.amount;
  }, 0);

 return (
  <div className="container">
    <h2>Student Expense Tracker</h2>
    <h3>Total Spent: ₹{totalAmount}</h3>
    <ExpenseForm refresh={fetchExpenses} />
    <ExpenseList expenses={expenses} refresh={fetchExpenses} />
  </div>
);
}

export default App;
