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
  return (
    <div className="mt-6 bg-white rounded-2xl shadow-xl border border-gray-200 p-6">

      <h2 className="text-2xl font-bold mb-6 text-center">
        Expense List
      </h2>

      {expenses.length === 0 ? (
        <div className="text-center py-10">
          <p className="text-gray-500 text-lg font-medium">
            No Matching Expenses Found.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto">

          <table className="w-full overflow-hidden rounded-2xl shadow-2xl border border-gray-200">

            <thead>
              <tr className="bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-500 text-white">

                <th className="px-5 py-4 text-center font-bold">
                  #
                </th>

                <th className="px-5 py-4 text-left font-bold">
                  Category
                </th>

                <th className="px-5 py-4  font-bold text-left">
                  Amount
                </th>

                <th className="px-5 py-4  font-bold text-left">
                  Date
                </th>

                <th className="px-5 py-4  font-bold text-left">
                  Note
                </th>

                <th className="px-5 py-4 text-center rounded-tr-xl">
                  Actions
                </th>

              </tr>
            </thead>

            <tbody>
              {expenses.map((expense, index) => (
                <tr
                  key={expense.id}
                  className="odd:bg-white even:bg-slate-100 hover:bg-cyan-50
                   hover:scale-[1.01] transition-all duration-300"
                >
                  <td className="px-4 py-4 font-semibold">
                    {index + 1}
                  </td>

                  <td className="px-5 py-4">
                    <span className="px-3 py-1 rounded-full text-sm font-semibold bg-blue-100
                    text-blue-700">
                    {expense.category}
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span className="font-bold text-green-600 text-lg">
                    ₹{expense.amount.toLocaleString("en-IN")}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-gray-600 font-medium">
                    {new Date(expense.date).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>

                  <td className="px-5 py-4">
                    <span className="text-gray-700 italic">
                    {expense.note || "-"}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex justify-center gap-3">

                      <button
                        onClick={() => onEditExpense(expense)}
                        className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 
                        rounded-xl shadow-lg hover:scale-[1.10] transition-all duration-300"
                      >
                        ✏️ Edit
                      </button>

                      <button
                        onClick={() => onDeleteExpense(expense.id)}
                        className="bg-gradient-to-r from-red-400 to-pink-500 text-white px-4 py-2 
                        rounded-xl shadow-lg hover:scale-[1.10] transition-all duration-300"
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
      )}

    </div>
  );
}

export default ExpenseList;