import type { Expense } from "../types/expense";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

interface Props {
  expenses: Expense[];
}

function BarChartBox({ expenses }: Props) {
  const categories = ["Food", "Travel", "Bills", "Shopping", "Others"];

  const data = categories.map((category) => ({
    category,
    total: expenses
      .filter((expense) => expense.category === category)
      .reduce((sum, expense) => sum + expense.amount, 0),
  }));

  if (expenses.length === 0) {
  return (
    <div className="bg-white shadow rounded-xl p-5 mt-6 text-center">
      <h2 className="text-xl font-bold mb-4">
        Expense by Category
      </h2>

      <p className="text-gray-500">
        No Expense Data Available
      </p>
    </div>
  );
}

  return (
    <div className="bg-white shadow rounded-xl p-5 mt-6">
      <h2 className="text-xl font-bold mb-4">
        Expense by Category
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" />
          <YAxis />
          <Tooltip
 formatter={(value) => [
   `₹${Number(value).toLocaleString("en-IN")}`,
   "Amount",
 ]}
/>
          <Bar dataKey="total" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default BarChartBox;