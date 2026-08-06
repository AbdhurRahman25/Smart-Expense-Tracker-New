import type { Expense } from "../types/expense";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

interface Props {
  expenses: Expense[];
}

const COLORS = [
  "#3B82F6",
  "#10B981",
  "#F59E0B",
  "#EF4444",
  "#8B5CF6",
];

function PieChartBox({ expenses }: Props) {
  const categories = ["Food", "Travel", "Bills", "Shopping", "Others"];

  const data = categories.map((category) => ({
    name: category,
    value: expenses
      .filter((expense) => expense.category === category)
      .reduce((sum, expense) => sum + expense.amount, 0),
  }));

  if (expenses.length === 0) {
  return (
    <div className="bg-white shadow rounded-xl p-5 mt-6 text-center">
      <h2 className="text-xl font-bold mb-4">
        Expense Distribution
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
        Expense Distribution
      </h2>

      <ResponsiveContainer width="100%" height={350}>
        <PieChart>
          <Pie
            data={data.filter((item) => item.value > 0)}
            dataKey="value"
            nameKey="name"
            outerRadius={120}
            label
          >
            {data.map((_, index) => (
              <Cell
                key={index}
                fill={COLORS[index % COLORS.length]}
              />
            ))}
          </Pie>

          <Tooltip
 formatter={(value) => [
   `₹${Number(value).toLocaleString("en-IN")}`,
   "Amount",
 ]}
/>
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}

export default PieChartBox;