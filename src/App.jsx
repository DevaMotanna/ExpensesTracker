import { useEffect, useState } from "react";
import ExpenseForm from "./Components/ExpenseForm";
import ExpenseList from "./Components/ExpenseList";
import Filters from "./Components/Filters";
import ExpenseChart from "./Components/ExpenseChart";
import SearchBar from "./Components/SearchBar";
import ExpenseSummary from "./Components/ExpenseSummary";

const App = () => {
  // ✅ STATE (ONLY ONCE)
  const [expenses, setExpenses] = useState(
    JSON.parse(localStorage.getItem("expenses")) || []
  );

  const [filter, setFilter] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");

  // ✅ LOCAL STORAGE
  useEffect(() => {
    localStorage.setItem("expenses", JSON.stringify(expenses));
  }, [expenses]);

  // ✅ ADD EXPENSE
  const addExpense = (expense) => {
    setExpenses([{ ...expense, id: Date.now() }, ...expenses]);
  };

  // ✅ DELETE EXPENSE
  const deleteExpense = (id) => {
    setExpenses(expenses.filter((e) => e.id !== id));
  };

  // ✅ CATEGORY + SEARCH FILTER
  const filteredExpenses = expenses.filter((e) => {
    const matchesCategory = filter === "All" || e.category === filter;

    const search = searchTerm.toLowerCase();

    const matchesSearch =
      e.note.toLowerCase().includes(search) ||
      e.category.toLowerCase().includes(search) ||
      e.amount.toString().includes(search) ||
      e.date.includes(search);

    return matchesCategory && matchesSearch;
  });

  return (
  <div className="min-h-screen bg-gray-100 p-5">
    <h1 className="text-4xl font-bold text-center mb-5">
      💸 Expense Tracker
    </h1>

    <ExpenseForm addExpense={addExpense} />

    {/* Filters & Search */}
    <Filters filter={filter} setFilter={setFilter} />
    <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

    {/* ✅ SUMMARY (Total + Category-wise) */}
    <ExpenseSummary expenses={filteredExpenses} />

    {/* Visualization */}
    <ExpenseChart expenses={filteredExpenses} />

    {/* List */}
    <ExpenseList
      expenses={filteredExpenses}
      deleteExpense={deleteExpense}
    />
  </div>
);
};

export default App;
