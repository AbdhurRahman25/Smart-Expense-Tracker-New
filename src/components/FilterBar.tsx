interface FilterBarProps {
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
  categoryFilter: string;
  setCategoryFilter: React.Dispatch<React.SetStateAction<string>>;
  sortBy: string;
  setSortBy: React.Dispatch<React.SetStateAction<string>>;
  totalEntries: number;
}

function FilterBar({
  search,
  setSearch,
  categoryFilter,
  setCategoryFilter,
  sortBy,
  setSortBy,
  totalEntries,
}: FilterBarProps) {
  return (
    <div
      className="bg-gradient-to-r
      from-indigo-50
      via-white
      to-blue-100
      rounded-2xl
      p-6
      shadow-xl
      border border-indigo-200"
    >
      <h2 className="text-3xl font-extrabold text-center mb-6 bg-gradient-to-r
      from-cyan-400 via-blue-500 to-violet-500
      bg-clip-text text-transparent">
        FILTER EXPENSES
      </h2>

      <p className="text-lg font-semibold mb-5">
        Total Entries :
        <span className="text-blue-600 font-bold">
          {" "}
          {totalEntries}
        </span>
      </p>

      {/* Search */}
      <div className="relative group mb-6 ">
        <input
          type="text"
          placeholder=" "
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="peer w-full border rounded-xl px-4 pt-6 pb-2
          hover:scale-[1.03]
          hover:border-cyan-500
          hover:ring-2
          hover:ring-cyan-300
          focus:ring-2
          focus:ring-cyan-500
          focus:border-cyan-500
          focus:outline-none
          transition-all"
        />

        <label
          className={`absolute left-4 transition-all duration-300
          ${
            search
              ? "top-1 text-sm font-semibold text-cyan-600"
              : "top-4 text-gray-500"
          }
          group-hover:top-1
          group-hover:text-sm
          group-hover:font-semibold
          group-hover:text-cyan-600
          peer-focus:top-1
          peer-focus:text-sm
          peer-focus:font-semibold
          peer-focus:text-cyan-600`}
        >
          Search Expense
        </label>
      </div>

      {/* Category */}
      <div className="relative group mb-6">
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="peer appearance-none w-full border rounded-xl px-4 pt-6 pb-2
          hover:scale-[1.03]
          hover:border-blue-500
          hover:ring-2
          hover:ring-blue-300
          focus:ring-2
          focus:ring-blue-500
          focus:border-blue-500
          focus:outline-none
          transition-all"
        >
          <option value="All">All Categories</option>
          <option value="Shopping">Shopping 🛒</option>
          <option value="Food">Food 🍔</option>
          <option value="Travel">Travel ✈️</option>
          <option value="Bills">Bills 💡</option>
          <option value="Others">Others ❓</option>
        </select>

        <label
          className={`absolute left-4 transition-all duration-300
          ${
            categoryFilter !== " "
              ? "top-1 text-sm font-semibold text-blue-600"
              : "top-4 text-gray-500"
          }
          group-hover:top-1
          group-hover:text-sm
          group-hover:font-semibold
          group-hover:text-blue-600
          peer-focus:top-1
          peer-focus:text-sm
          peer-focus:font-semibold
          peer-focus:text-blue-600`}
        >
          Category Filter
        </label>
      </div>

      {/* Sort */}
      <div className="relative group">
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="peer appearance-none w-full border rounded-xl px-4 pt-6 pb-2
          hover:scale-[1.03]
          hover:border-violet-500
          hover:ring-2
          hover:ring-violet-300
          focus:ring-2
          focus:ring-violet-500
          focus:border-violet-500
          focus:outline-none
          transition-all"
        >
          <option value="latest">Latest First</option>
          <option value="oldest">Oldest First</option>
          <option value="high">Highest Amount</option>
          <option value="low">Lowest Amount</option>
        </select>

        <label
          className="absolute left-4 top-1 text-sm font-semibold
          text-violet-600
          transition-all duration-300"
        >
          Sort By
        </label>
      </div>
    </div>
  );
}

export default FilterBar;