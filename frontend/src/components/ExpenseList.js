import axios from "axios";

function ExpenseList({ expenses, refresh }) {
  const deleteExpense = async (id) => {
    await axios.delete(`http://localhost:5000/api/expenses/${id}`);
    refresh();
  };

  if (!expenses || expenses.length === 0) {
    return <p>No expenses yet</p>;
  }

  return (
    <div>
      <h3>Expenses</h3>
      <ul>
        {expenses.map((exp) => (
          <li key={exp._id}>
            <strong>{exp.title}</strong> — ₹{exp.amount} ({exp.category})
            <button
              style={{ marginLeft: "10px" }}
              onClick={() => deleteExpense(exp._id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ExpenseList;
