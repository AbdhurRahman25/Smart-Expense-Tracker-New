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

  const shopping = expenses.filter((item) => item.category === "Shopping")
    .reduce((sum, item) => sum + item.amount, 0);

  const others = expenses
    .filter((item) => item.category === "Others")
    .reduce((sum, item) => sum + item.amount, 0);

    const highest = expenses.length
  ? expenses.reduce((a, b) => (a.amount > b.amount ? a : b))
  : null;

const lowest = expenses.length
  ? expenses.reduce((a, b) => (a.amount < b.amount ? a : b))
  : null;

const average = expenses.length
  ? expenses.reduce((sum, item) => sum + item.amount, 0) / expenses.length
  : 0;

const categoryCount: Record<string, number> = {};

expenses.forEach((expense) => {
  categoryCount[expense.category] =
    (categoryCount[expense.category] || 0) + 1;
});

const mostUsed =
  expenses.length > 0
    ? Object.keys(categoryCount).reduce((a, b) =>
        categoryCount[a] > categoryCount[b] ? a : b
      )
    : "-";

    
            const today = new Date().toISOString().split("T")[0];


    const todayExpense = expenses
  .filter((expense) => expense.date === today)
  .reduce((sum, expense) => sum + expense.amount, 0);

const currentMonth = new Date().getMonth();
const currentYear = new Date().getFullYear();

const monthExpense = expenses
  .filter((expense) => {
    const d = new Date(expense.date);
    return (
      d.getMonth() === currentMonth &&
      d.getFullYear() === currentYear
    );
  })
  .reduce((sum, expense) => sum + expense.amount, 0);

  return (
    <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-6 mt-10">
      <div className="bg-blue-500 rounded-2xl p-6 min-h-[130px] flex flex-col justify-center shadow-xl text-white hover:scale-[1.03] transition-all duration-300">
        <h3>Total</h3>
        <p className="text-2xl font-bold">₹{total.toLocaleString("en-IN")}</p>
      </div>

      <div className="bg-green-500 rounded-2xl p-6 min-h-[130px] flex flex-col justify-center shadow-xl text-white hover:scale-[1.03] transition-all duration-300">
        <h3>Food</h3>
        <p className="text-2xl font-bold">₹{food.toLocaleString("en-IN")}</p>
      </div>

      <div className="bg-yellow-500 rounded-2xl p-6 min-h-[130px] flex flex-col justify-center shadow-xl text-white hover:scale-[1.03] transition-all duration-300">
        <h3>Travel</h3>
        <p className="text-2xl font-bold">₹{travel.toLocaleString("en-IN")}</p>
      </div>

      <div className="bg-red-500 rounded-2xl p-6 min-h-[130px] flex flex-col justify-center shadow-xl text-white hover:scale-[1.03] transition-all duration-300">
        <h3>Bills</h3>
        <p className="text-2xl font-bold">₹{bills.toLocaleString("en-IN")}</p>
      </div>

      <div className="bg-pink-500 rounded-2xl p-6 min-h-[130px] flex flex-col justify-center shadow-xl text-white hover:scale-[1.03] transition-all duration-300">
        <h3>Shopping</h3>
        <p className="text-2xl font-bold">₹{shopping.toLocaleString("en-IN")}</p>
      </div>

      <div className="bg-purple-500 rounded-2xl p-6 min-h-[130px] flex flex-col justify-center shadow-xl text-white hover:scale-[1.03] transition-all duration-300">
        <h3>Others</h3>
        <p className="text-2xl font-bold">₹{others.toLocaleString("en-IN")}</p>
      </div>

      
  <div className="bg-red-500 rounded-2xl p-6 min-h-[130px] flex flex-col justify-center shadow-xl text-white hover:scale-[1.03] transition-all duration-300">
    <h3 className="font-bold">Highest Expense</h3>
    <p className="text-2xl font-bold">
      ₹{highest?.amount.toLocaleString("en-IN") ?? 0}
    </p>
  </div>

  <div className="bg-green-500 rounded-2xl p-6 min-h-[130px] flex flex-col justify-center shadow-xl text-white hover:scale-[1.03] transition-all duration-300">
    <h3 className="font-bold">Lowest Expense</h3>
    <p className="text-2xl font-bold">
      ₹{lowest?.amount.toLocaleString("en-IN") ?? 0}
    </p>
  </div>

  <div className="bg-blue-500 rounded-2xl p-6 min-h-[130px] flex flex-col justify-center shadow-xl text-white hover:scale-[1.03] transition-all duration-300">
    <h3 className="font-bold">Average Expense</h3>
    <p className="text-2xl font-bold">
      ₹{average.toFixed(2)}
    </p>
  </div>

  <div className="bg-purple-500 rounded-2xl p-6 min-h-[130px] flex flex-col justify-center shadow-xl text-white hover:scale-[1.03] transition-all duration-300">
    <h3 className="font-bold">Most Used Category</h3>
    <p className="text-2xl font-bold">{mostUsed}</p>
  </div>

  <div className="bg-cyan-500 rounded-2xl p-6 min-h-[130px] flex flex-col justify-center shadow-xl text-white hover:scale-[1.03] transition-all duration-300">
<h3 className="font-bold">Today's Expense</h3>
<p className="text-2xl font-bold">
₹{todayExpense.toLocaleString("en-IN")}
</p>
</div>

<div className="bg-indigo-500 rounded-2xl p-6 min-h-[130px] flex flex-col justify-center shadow-xl text-white hover:scale-[1.03] transition-all duration-300">
<h3 className="font-bold">This Month Expense</h3>
<p className="text-2xl font-bold">
₹{monthExpense.toLocaleString("en-IN")}
</p>
</div>
</div>

  );
}

export default SummaryCards;