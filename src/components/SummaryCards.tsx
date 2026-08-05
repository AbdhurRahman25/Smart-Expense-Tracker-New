import type { Expense } from "../types/expense";

interface SummaryCardsProps {
  expenses: Expense[];
}

function SummaryCards({ expenses }: SummaryCardsProps) {
  const total = expenses.reduce((sum, item) => sum + item.amount, 0);

  const food = expenses
    .filter((item) => item.category === "Food")
    .reduce((sum, item) => sum + item.amount, 0);

  const travel = expenses
    .filter((item) => item.category === "Travel")
    .reduce((sum, item) => sum + item.amount, 0);

  const bills = expenses
    .filter((item) => item.category === "Bills")
    .reduce((sum, item) => sum + item.amount, 0);

  const others = expenses
    .filter((item) => item.category === "Others")
    .reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 mb-6">
      <div className="bg-blue-500 text-white p-4 rounded-lg">
        <h3>Total</h3>
        <p className="text-2xl font-bold">₹{total}</p>
      </div>

      <div className="bg-green-500 text-white p-4 rounded-lg">
        <h3>Food</h3>
        <p className="text-2xl font-bold">₹{food}</p>
      </div>

      <div className="bg-yellow-500 text-white p-4 rounded-lg">
        <h3>Travel</h3>
        <p className="text-2xl font-bold">₹{travel}</p>
      </div>

      <div className="bg-red-500 text-white p-4 rounded-lg">
        <h3>Bills</h3>
        <p className="text-2xl font-bold">₹{bills}</p>
      </div>

      <div className="bg-purple-500 text-white p-4 rounded-lg">
        <h3>Others</h3>
        <p className="text-2xl font-bold">₹{others}</p>
      </div>
    </div>
  );
}

export default SummaryCards;