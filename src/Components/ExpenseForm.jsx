import { useState } from "react";

const ExpenseForm = ({ addExpense }) => {
  const [form, setForm] = useState({
    amount: "",
    category: "",
    date: "",
    note: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    // ❌ Stop if category not selected
    if (!form.amount || !form.date || !form.category) return;

    addExpense(form);
    setForm({ amount: "", category: "", date: "", note: "" });
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="
        bg-white p-4 rounded shadow mb-4
        grid grid-cols-1 gap-3
        sm:grid-cols-2 sm:gap-4
      "
    >
      {/* Amount */}
      <input
        type="number"
        placeholder="Amount"
        className="border p-2 rounded"
        value={form.amount}
        onChange={(e) => setForm({ ...form, amount: e.target.value })}
      />

      {/* Category */}
      <select
        className="border p-2 rounded"
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
      >
        <option value="" disabled>
          Select item
        </option>
        <option value="Food">Food</option>
        <option value="Travel">Travel</option>
        <option value="Bills">Bills</option>
        <option value="Others">Others</option>
      </select>

      {/* Date */}
      <input
        type="date"
        className="border p-2 rounded"
        value={form.date}
        onChange={(e) => setForm({ ...form, date: e.target.value })}
      />

      {/* Note */}
      <input
        type="text"
        placeholder="Note"
        className="border p-2 rounded"
        value={form.note}
        onChange={(e) => setForm({ ...form, note: e.target.value })}
      />

      {/* Button */}
      <button
        className="
          bg-blue-600 text-white py-2 rounded
          col-span-1 sm:col-span-2
        "
      >
        Add Expense
      </button>
    </form>
  );
};

export default ExpenseForm;
