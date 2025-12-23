import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const ExpenseChart = ({ expenses }) => {
  const categories = ["Food", "Travel", "Bills", "Others"];

  const data = {
    labels: categories,
    datasets: [
      {
        data: categories.map((cat) =>
          expenses
            .filter((e) => e.category === cat)
            .reduce((sum, e) => sum + Number(e.amount), 0)
        ),
        backgroundColor: ["#60a5fa", "#34d399", "#f87171", "#facc15"],
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom",
      },
    },
  };

  return (
    <div className="bg-white px-4 py-4 rounded shadow mb-4 w-full">
      <h2 className="text-lg md:text-xl font-semibold mb-4 text-center">
        Category-wise Spending
      </h2>

      {/* Chart Container */}
      <div className="relative w-full h-[280px] sm:h-[320px] md:h-[400px]">
        <Pie data={data} options={options} />
      </div>
    </div>
  );
};

export default ExpenseChart;
