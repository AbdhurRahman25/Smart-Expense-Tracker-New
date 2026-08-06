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
    <div className="mt-6">
      <h2 className="text-2xl font-bold mb-4">
        Expense List
      </h2>

      {expenses.length === 0 ? (
        <div className="bg-white shadow rounded-lg p-6 text-center">
        <p className="text-gray-500 text-lg font-medium">
          No Matching Expenses Found.
        </p>
        </div>
      ) : (
        <div className="space-y-4">
          {expenses.map((expense) => (
            <div
              key={expense.id}
              className="bg-white shadow rounded-lg p-4 flex flex-col md:flex-row md:justify-between
              md:items-center gap-4"
            >
              <div>
                <h3 className="text-lg font-bold">
                  ₹{expense.amount.toLocaleString("en-IN")}
                </h3>

                <p>
                  <strong>Category:</strong> {expense.category}
                </p>

                <p>
                  <strong>Date:</strong> {""}{new Date(expense.date).toLocaleDateString("en-IN",{
                    day:"2-digit",
                    month:"short",
                    year:"numeric",
                  })}
                </p>

                <p>
                  <strong>Note:</strong> {expense.note}
                </p>
              </div>

              <button
                onClick={() => onEditExpense(expense)}
                className="bg-yellow-500 text-white px-4
                py-2 rounded-lg hover:bg-yellow-600"
              >
                🖋️ Edit
              </button>

              <button
                onClick={() => onDeleteExpense(expense.id)}
                className="bg-red-500 text-white px-4 
                py-2 rounded-lg hover:bg-red-600"
              >
                ❌ Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ExpenseList;