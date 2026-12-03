
import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import type { Expense } from "../types/expense";

function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const search = searchParams.get("search") || "";
  const categoryFilter = searchParams.get("category") || "All";
  const sortBy = searchParams.get("sort") || "latest";

  useEffect(() => {
    const savedExpenses = localStorage.getItem("expenses");

    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses));
    }
  }, []);

  const filteredExpenses = expenses
    .filter((expense) => {
      const matchesSearch =
        expense.category.toLowerCase().includes(search.toLowerCase()) ||
        expense.note.toLowerCase().includes(search.toLowerCase()) ||
        expense.amount.toString().includes(search);

      const matchesCategory =
        categoryFilter === "All" ||
        expense.category === categoryFilter;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case "latest":
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        case "oldest":
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        case "low":
          return a.amount - b.amount;
        case "high":
          return b.amount - a.amount;
        default:
          return 0;
      }
    });

  // Group expenses date-wise
  const groupedExpenses = filteredExpenses.reduce(
    (groups, expense) => {
      const dateKey = String(expense.date).slice(0, 10);

      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }

      groups[dateKey].push(expense);
      return groups;
    },
    {} as Record<string, Expense[]>
  );

  const sortedDates = Object.keys(groupedExpenses).sort((a, b) => {
    if (sortBy === "oldest") {
      return a.localeCompare(b);
    }

    if (sortBy === "latest") {
      return b.localeCompare(a);
    }

    return b.localeCompare(a);
  });

  const formatDate = (date: string) => {
    return new Date(date + "T00:00:00").toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    });
  };

  const handlePDF = () => {
    window.print();
  };

  const totalExpense = filteredExpenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-100 p-4 md:p-6">

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6 print:hidden">
        <div>
          <h1 className="text-3xl font-extrabold text-blue-700">
            Expense Details
          </h1>
          <p className="text-gray-500 mt-1">
            All expenses grouped by date
          </p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => navigate("/")}
            className="bg-gray-600 hover:bg-gray-700 text-white font-semibold px-5 py-3 rounded-xl shadow-lg transition-all"
          >
            ← Back
          </button>

          <button
            onClick={handlePDF}
            className="bg-gradient-to-r from-rose-500 via-red-500 to-pink-600 hover:from-rose-600 hover:via-red-600 hover:to-pink-700 text-white font-bold px-5 py-3 rounded-xl shadow-lg transition-all"
          >
            📄 PDF
          </button>
        </div>
      </div>

      {/* Filter Information */}
      <div className="bg-white/90 rounded-2xl shadow-xl border border-gray-200 p-5 mb-6 print:hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
            <p className="text-sm text-blue-500 font-semibold">
              🔎 Search
            </p>
            <p className="font-bold text-gray-700 mt-1">
              {search || "No Search"}
            </p>
          </div>

          <div className="bg-purple-50 rounded-xl p-4 border border-purple-100">
            <p className="text-sm text-purple-500 font-semibold">
              🏷️ Category
            </p>
            <p className="font-bold text-gray-700 mt-1">
              {categoryFilter === "All" ? "All Categories" : categoryFilter}
            </p>
          </div>

          <div className="bg-cyan-50 rounded-xl p-4 border border-cyan-100">
            <p className="text-sm text-cyan-500 font-semibold">
              ↕️ Sort
            </p>
            <p className="font-bold text-gray-700 mt-1">
              {sortBy === "latest"
                ? "Latest First"
                : sortBy === "oldest"
                ? "Oldest First"
                : sortBy === "low"
                ? "Lowest Amount"
                : "Highest Amount"}
            </p>
          </div>
        </div>
      </div>

      {/* Overall Summary */}
      <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-5 mb-6">
        <div className="flex flex-wrap justify-between items-center gap-3">
          <div>
            <p className="text-gray-500 font-semibold">
              Total Filtered Expenses
            </p>
            <h2 className="text-2xl font-extrabold text-blue-700">
              {filteredExpenses.length} Entries
            </h2>
          </div>

          <div>
            <p className="text-gray-500 font-semibold">
              Total Amount
            </p>
            <h2 className="text-2xl font-extrabold text-green-600">
              ₹{totalExpense.toLocaleString("en-IN")}
            </h2>
          </div>
        </div>
      </div>

      {/* Date-wise Expense Cards */}
      <div className="space-y-6">
        {sortedDates.length > 0 ? (
          sortedDates.map((date) => {
            const dailyExpenses = groupedExpenses[date];

            const dailyTotal = dailyExpenses.reduce(
              (sum, expense) => sum + expense.amount,
              0
            );

            return (
              <div
                key={date}
                className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden"
              >
                {/* Date Header */}
                <div className="bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-600 p-5">
                  <div className="flex flex-wrap justify-between items-center gap-3">
                    <div>
                      <h2 className="text-xl md:text-2xl font-extrabold text-white">
                        📅 {formatDate(date)}
                      </h2>
                      <p className="text-blue-100 text-sm mt-1">
                        {dailyExpenses.length} Expenses
                      </p>
                    </div>

                    <div className="bg-white/20 rounded-xl px-4 py-2">
                      <p className="text-blue-100 text-xs font-semibold">
                        Daily Total
                      </p>
                      <p className="text-white text-xl font-extrabold">
                        ₹{dailyTotal.toLocaleString("en-IN")}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Daily Expense List */}
                <div className="p-4 md:p-5 overflow-x-auto">
                  <table className="w-full border-separate border-spacing-y-2">
                    <thead>
                      <tr className="text-gray-500 text-sm">
                        <th className="px-3 py-3 text-left">#</th>
                        <th className="px-3 py-3 text-left">Category</th>
                        <th className="px-3 py-3 text-left">Amount</th>
                        <th className="px-3 py-3 text-left">Note</th>
                      </tr>
                    </thead>

                    <tbody>
                      {dailyExpenses.map((expense, index) => (
                        <tr
                          key={expense.id}
                          className="bg-gray-50 hover:bg-blue-50 transition-colors"
                        >
                          <td className="px-3 py-4 font-bold text-gray-500 rounded-l-xl">
                            {index + 1}
                          </td>

                          <td className="px-3 py-4">
                            <span className="inline-block bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 px-3 py-1 rounded-full text-sm font-semibold">
                              {expense.category}
                            </span>
                          </td>

                          <td className="px-3 py-4">
                            <span className="text-green-600 font-extrabold">
                              ₹{expense.amount.toLocaleString("en-IN")}
                            </span>
                          </td>

                          <td className="px-3 py-4 text-gray-500 italic rounded-r-xl">
                            {expense.note || "No note"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })
        ) : (
          <div className="bg-white rounded-3xl shadow-lg p-10 text-center">
            <p className="text-5xl mb-3">📭</p>
            <h2 className="text-xl font-bold text-gray-700">
              No Expenses Found
            </h2>
            <p className="text-gray-500 mt-2">
              Try changing your search or category filter.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default ExpensesPage;
