const ExpenseSummary = ({ expenses }) => {
  const categories = ["Food", "Travel", "Bills", "Others"];

  const total = expenses.reduce(
    (sum, e) => sum + Number(e.amount),
    0
  );

  const breakdown = categories.map((cat) => {
    const amount = expenses
      .filter((e) => e.category === cat)
      .reduce((sum, e) => sum + Number(e.amount), 0);

    return {
      category: cat,
      amount,
      percent: total
        ? ((amount / total) * 100).toFixed(1)
        : 0
    };
  });

  return (
    <div className="bg-white rounded shadow p-4 mb-4">
      {/* Total */}
      <h2 className="text-lg font-semibold mb-2">
        Total Spending
      </h2>
      <p className="text-2xl font-bold text-blue-600 mb-4">
        ₹{total}
      </p>

      {/* Breakdown */}
      <h3 className="text-md font-semibold mb-2">
        Category-wise Breakdown
      </h3>

      <div className="space-y-2">
        {breakdown.map((item) => (
          <div
            key={item.category}
            className="flex justify-between text-sm"
          >
            <span>{item.category}</span>
            <span>
              ₹{item.amount} ({item.percent}%)
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExpenseSummary;
