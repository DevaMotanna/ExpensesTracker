import { Trash2 } from "lucide-react";

const ExpenseList = ({ expenses, deleteExpense }) => {
  return (
    <div className="bg-white rounded shadow p-4">
      {expenses.length === 0 && (
        <p className="text-center text-gray-500">No expenses found</p>
      )}

      {expenses.map((e) => (
        <div
          key={e.id}
          className="
            flex flex-col gap-2 py-3 border-b
            sm:flex-row sm:items-center sm:justify-between
          "
        >
          <div className="flex-1">
            <p className="font-semibold">
              ₹{e.amount}
              <span className="text-sm text-gray-500"> • {e.category}</span>
            </p>
            <p className="text-xs sm:text-sm text-gray-500">{e.date}</p>
            {e.note && <p className="text-sm break-words">{e.note}</p>}
          </div>

          <button
            onClick={() => deleteExpense(e.id)}
            className="
              text-red-500 p-2 rounded
              hover:bg-red-100
              self-end sm:self-center
            "
            aria-label="Delete expense"
          >
            <Trash2 size={18} />
          </button>
        </div>
      ))}
    </div>
  );
};

export default ExpenseList;
