const Filters = ({ filter, setFilter }) => {
  const categories = ["All", "Food", "Travel", "Bills", "Others"];

  return (
    <div
      className="
        mb-4
        flex gap-2
        overflow-x-auto
        sm:overflow-visible
        sm:flex-wrap
        scrollbar-hide
      "
    >
      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => setFilter(cat)}
          className={`
            flex-shrink-0
            px-4 py-2
            text-sm sm:text-base
            rounded-full border transition
            ${
              filter === cat
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-gray-700 hover:bg-blue-100"
            }
          `}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default Filters;
