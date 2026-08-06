import type { Expense } from "../types/expense";

interface Props {
  expenses: Expense[];
}

function DashboardCards({ expenses }: Props) {
  if (expenses.length === 0) return null;

  const highest = expenses.reduce((a, b) =>
    a.amount > b.amount ? a : b
  );

  const lowest = expenses.reduce((a, b) =>
    a.amount < b.amount ? a : b
  );

  const average =
    expenses.reduce((sum, item) => sum + item.amount, 0) /
    expenses.length;

  const categoryCount: Record<string, number> = {};

  expenses.forEach((expense) => {
    categoryCount[expense.category] =
      (categoryCount[expense.category] || 0) + 1;
  });

  const mostUsed = Object.keys(categoryCount).reduce((a, b) =>
    categoryCount[a] > categoryCount[b] ? a : b
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">

      <div className="bg-red-500 text-white rounded-xl p-5">
        <h3 className="font-bold">Highest Expense</h3>
        <p className="text-2xl font-bold">
          ₹{highest.amount.toLocaleString("en-IN")}
        </p>
      </div>

      <div className="bg-green-500 text-white rounded-xl p-5">
        <h3 className="font-bold">Lowest Expense</h3>
        <p className="text-2xl font-bold">
          ₹{lowest.amount.toLocaleString("en-IN")}
        </p>
      </div>

      <div className="bg-blue-500 text-white rounded-xl p-5">
        <h3 className="font-bold">Average Expense</h3>
        <p className="text-2xl font-bold">
          ₹{average.toFixed(2)}
        </p>
      </div>

      <div className="bg-purple-500 text-white rounded-xl p-5">
        <h3 className="font-bold">Most Used Category</h3>
        <p className="text-2xl font-bold">
          {mostUsed}
        </p>
      </div>

    </div>
  );
}

export default DashboardCards;