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
        <p className="text-gray-500">
          No Expense Added Yet.
        </p>
      ) : (
        <div className="space-y-4">
          {expenses.map((expense) => (
            <div
              key={expense.id}
              className="bg-white shadow rounded-lg p-4 flex justify-between items-center"
            >
              <div>
                <h3 className="text-lg font-bold">
                  ₹{expense.amount}
                </h3>

                <p>
                  <strong>Category:</strong> {expense.category}
                </p>

                <p>
                  <strong>Date:</strong> {expense.date}
                </p>

                <p>
                  <strong>Note:</strong> {expense.note}
                </p>
              </div>

              <button
                onClick={() => onEditExpense(expense)}
                className="bg-yellow-500 text-white px-4 py-2 
                rounded-lg hover:bg-yellow-600"
              >
                Edit
              </button>

              <button
                onClick={() => onDeleteExpense(expense.id)}
                className="bg-red-500 text-white px-4 py-2 
                rounded-lg hover:bg-red-600"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ExpenseList;