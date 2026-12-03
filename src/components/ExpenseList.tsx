
import type { Expense } from "../types/expense";

interface ExpenseListProps {
  expenses: Expense[];
  onDeleteExpense: (id: string) => void;
  onEditExpense: (expense: Expense) => void;
}

function ExpenseList({
  expenses,
  onDeleteExpense,
  onEditExpense,
}: ExpenseListProps) {

  // Group expenses by date
  const groupedExpenses = expenses.reduce(
    (groups, expense) => {
      const dateKey = expense.date.slice(0, 10);

      if (!groups[dateKey]) {
        groups[dateKey] = [];
      }

      groups[dateKey].push(expense);

      return groups;
    },
    {} as Record<string, Expense[]>
  );

  // Sort dates - Latest first
  const sortedDates = Object.keys(groupedExpenses).sort(
    (a, b) => b.localeCompare(a)
  );

  // Show only latest 5 date cards
  const visibleDates = sortedDates.slice(0, 5);

  const formatDate = (date: string) => {
    return new Date(date + "T00:00:00").toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "long",
        year: "numeric",
      }
    );
  };

  const overallTotal = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  return (
    <div className="mt-8 space-y-6">

      {/* Main Header */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 rounded-3xl p-6 shadow-xl">

        <div className="flex justify-between items-center flex-wrap gap-3">

          <div>
            <h2 className="text-2xl font-extrabold text-white">
              Expense Overview
            </h2>

            <p className="text-blue-200 text-sm mt-1">
              Your latest 5 days expense records
            </p>
          </div>

          <div className="bg-white/10 border border-white/20 rounded-2xl px-5 py-3">
            <p className="text-blue-200 text-xs">
              Total Records
            </p>

            <p className="text-2xl font-bold text-white">
              {expenses.length}
            </p>
          </div>

        </div>
      </div>

      {/* Empty State */}
      {sortedDates.length === 0 ? (

        <div className="bg-white rounded-3xl shadow-xl p-12 text-center border border-gray-200">

          <div className="text-5xl mb-4">📊</div>

          <h3 className="text-xl font-bold text-gray-700">
            No Expenses Found
          </h3>

          <p className="text-gray-500 mt-2">
            Your daily expenses will appear here.
          </p>

        </div>

      ) : (

        <>
          {/* Showing Information */}
          <p className="text-sm text-gray-500 font-semibold">
            Showing {visibleDates.length} of {sortedDates.length} days
          </p>

          {/* Latest 5 Date Wise Cards */}
          {visibleDates.map((date) => {

            const dailyExpenses = groupedExpenses[date];

            const dailyTotal = dailyExpenses.reduce(
              (sum, expense) => sum + expense.amount,
              0
            );

            return (

              <div
                key={date}
                className="bg-white rounded-3xl shadow-xl border border-gray-200 overflow-hidden hover:shadow-2xl transition-all duration-300"
              >

                {/* Date Card Header */}
                <div className="bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-600 p-5">

                  <div className="flex justify-between items-center flex-wrap gap-3">

                    <div>
                      <p className="text-blue-100 text-sm font-medium">
                        📅 Daily Expenses
                      </p>

                      <h3 className="text-xl font-extrabold text-white mt-1">
                        {formatDate(date)}
                      </h3>
                    </div>

                    <div className="bg-white/20 backdrop-blur-md rounded-xl px-4 py-2 text-center">

                      <p className="text-xs text-white">
                        Total Entries
                      </p>

                      <p className="text-xl font-bold text-white">
                        {dailyExpenses.length}
                      </p>

                    </div>

                  </div>

                </div>

                {/* Expense Table */}
                <div className="overflow-x-auto p-4 sm:p-5">

                  <table className="w-full min-w-[700px]">

                    <thead>
                      <tr className="bg-slate-100 text-slate-600 text-sm">

                        <th className="px-4 py-4 text-center rounded-l-xl">
                          #
                        </th>

                        <th className="px-4 py-4 text-left">
                          Category
                        </th>

                        <th className="px-4 py-4 text-left">
                          Amount
                        </th>

                        <th className="px-4 py-4 text-left">
                          Note
                        </th>

                        <th className="px-4 py-4 text-center rounded-r-xl">
                          Actions
                        </th>

                      </tr>
                    </thead>

                    <tbody>

                      {dailyExpenses.map((expense, index) => (

                        <tr
                          key={expense.id}
                          className="border-b border-gray-100 hover:bg-blue-50 transition-colors"
                        >

                          <td className="px-4 py-4 text-center">
                            <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-indigo-100 text-indigo-700 font-bold">
                              {index + 1}
                            </span>
                          </td>

                          <td className="px-4 py-4">
                            <span className="inline-block px-3 py-1.5 rounded-full text-xs font-bold bg-blue-100 text-blue-700">
                              {expense.category}
                            </span>
                          </td>

                          <td className="px-4 py-4">
                            <span className="font-extrabold text-green-700 text-lg whitespace-nowrap">
                              ₹{expense.amount.toLocaleString("en-IN")}
                            </span>
                          </td>

                          <td className="px-4 py-4 text-gray-600 text-sm italic">
                            {expense.note || "-"}
                          </td>

                          <td className="px-4 py-4">
                            <div className="flex justify-center gap-2">

                              <button
                                onClick={() => onEditExpense(expense)}
                                className="bg-gradient-to-r from-amber-400 to-orange-500 text-white px-3 py-2 rounded-xl text-sm font-bold shadow-md hover:scale-105 transition-all"
                              >
                                ✏️ Edit
                              </button>

                              <button
                                onClick={() => onDeleteExpense(expense.id)}
                                className="bg-gradient-to-r from-rose-500 to-red-600 text-white px-3 py-2 rounded-xl text-sm font-bold shadow-md hover:scale-105 transition-all"
                              >
                                🗑️ Delete
                              </button>

                            </div>
                          </td>

                        </tr>

                      ))}

                    </tbody>

                  </table>

                </div>

                {/* Daily Total Footer */}
                <div className="bg-gradient-to-r from-green-50 to-emerald-100 border-t border-green-200 px-6 py-5">

                  <div className="flex justify-between items-center flex-wrap gap-3">

                    <div>
                      <p className="text-sm text-gray-600 font-medium">
                        Daily Total
                      </p>

                      <p className="text-xs text-gray-500 mt-1">
                        {dailyExpenses.length} expenses recorded
                      </p>
                    </div>

                    <h3 className="text-2xl font-extrabold text-green-700">
                      ₹{dailyTotal.toLocaleString("en-IN")}
                    </h3>

                  </div>

                </div>

              </div>

            );

          })}
        </>
      )}

      {/* Overall Total - All Filtered Expenses */}
      {expenses.length > 0 && (

        <div className="bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 rounded-3xl p-6 shadow-xl">

          <div className="flex justify-between items-center flex-wrap gap-3">

            <div>
              <p className="text-green-100 text-sm">
                Overall Expenses
              </p>

              <h3 className="text-white text-xl font-extrabold">
                {sortedDates.length} Days
              </h3>
            </div>

            <h2 className="text-3xl font-extrabold text-white">
              ₹{overallTotal.toLocaleString("en-IN")}
            </h2>

          </div>

        </div>

      )}

    </div>
  );
}

export default ExpenseList;
