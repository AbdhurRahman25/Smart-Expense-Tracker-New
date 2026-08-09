import type { Expense } from "../types/expense";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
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

  const BAR_COLORS = [
    "#06B6D4",
    "#3B82F6",
    "#8B5CF6",
    "#EC4899",
    "#10B981",
  ];

  if (expenses.length === 0) {
    return (
      <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-6 mt-6">
        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center text-white text-xl shadow-md">
            📊
          </div>

          <div>
            <h2 className="text-xl font-extrabold text-gray-800">
              Expense by Category
            </h2>

            <p className="text-sm text-gray-400">
              Spending overview
            </p>
          </div>
        </div>

        <div className="h-[300px] flex items-center justify-center">
          <p className="text-gray-400 font-medium">
            No Expense Data Available
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      className="bg-white rounded-3xl shadow-xl border border-gray-200
      p-6 mt-6 hover:shadow-2xl transition-all duration-300"
    >

      {/* Header */}
      <div className="flex items-center justify-between mb-5">

        <div className="flex items-center gap-3">

          <div
            className="w-11 h-11 rounded-xl
            bg-gradient-to-r from-cyan-500 to-blue-600
            flex items-center justify-center
            text-white text-xl shadow-md"
          >
            📊
          </div>

          <div>
            <h2 className="text-xl font-extrabold text-gray-800">
              Expense by Category
            </h2>

            <p className="text-sm text-gray-400">
              Spending overview
            </p>
          </div>

        </div>

        <span
          className="hidden sm:block bg-blue-50 text-blue-600
          px-3 py-1 rounded-full text-xs font-bold"
        >
          BAR CHART
        </span>

      </div>

      {/* Chart */}
      <div className="w-full h-[320px]">

        <ResponsiveContainer width="100%" height="100%">

          <BarChart
            data={data}
            margin={{
              top: 10,
              right: 10,
              left: 0,
              bottom: 5,
            }}
            barCategoryGap="20%"
          >

            <defs>
              <linearGradient
                id="barGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#06B6D4" />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="4 4"
              vertical={false}
              stroke="#E5E7EB"
            />

            <XAxis
              dataKey="category"
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "#6B7280",
                fontSize: 12,
                fontWeight: 600,
              }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{
                fill: "#9CA3AF",
                fontSize: 11,
              }}
            />

            <Tooltip
              cursor={{ fill: "#EFF6FF" }}
              contentStyle={{
                borderRadius: "12px",
                border: "none",
                boxShadow: "0 8px 25px rgba(0,0,0,0.12)",
              }}
              formatter={(value) => [
                `₹${Number(value).toLocaleString("en-IN")}`,
                "Amount",
              ]}
            />

            <Bar
              dataKey="total"
              fill="url(#barGradient)"
              radius={[10, 10, 0, 0]}
              animationDuration={1000}
            >
              {data.map((_, index) => (
                <Cell
                  key={index}
                  fill={BAR_COLORS[index % BAR_COLORS.length]}
                />
              ))}
            </Bar>

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default BarChartBox;