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

  const chartData = data.filter((item) => item.value > 0);

  if (expenses.length === 0) {
    return (
      <div className="bg-white rounded-3xl shadow-xl border border-gray-200 p-6 mt-6">

        <div className="flex items-center gap-3 mb-5">

          <div
            className="w-11 h-11 rounded-xl
            bg-gradient-to-r from-violet-500 to-pink-500
            flex items-center justify-center
            text-white text-xl shadow-md"
          >
            🥧
          </div>

          <div>
            <h2 className="text-xl font-extrabold text-gray-800">
              Expense Distribution
            </h2>

            <p className="text-sm text-gray-400">
              Category breakdown
            </p>
          </div>

        </div>

        <div className="h-[320px] flex items-center justify-center">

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

      <div className="flex items-center justify-between mb-3">

        <div className="flex items-center gap-3">

          <div
            className="w-11 h-11 rounded-xl
            bg-gradient-to-r from-violet-500 to-pink-500
            flex items-center justify-center
            text-white text-xl shadow-md"
          >
            🥧
          </div>

          <div>

            <h2 className="text-xl font-extrabold text-gray-800">
              Expense Distribution
            </h2>

            <p className="text-sm text-gray-400">
              Category breakdown
            </p>

          </div>

        </div>

        <span
          className="hidden sm:block bg-purple-50 text-purple-600
          px-3 py-1 rounded-full text-xs font-bold"
        >
          PIE CHART
        </span>

      </div>

      {/* Chart */}

      <div className="w-full h-[350px]">

        <ResponsiveContainer width="100%" height="100%">

          <PieChart>

            <defs>
              <filter
                id="pieShadow"
                x="-20%"
                y="-20%"
                width="140%"
                height="140%"
              >
                <feDropShadow
                  dx="0"
                  dy="5"
                  stdDeviation="5"
                  floodOpacity="0.18"
                />
              </filter>
            </defs>

            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="45%"
              outerRadius={115}
              innerRadius={55}
              paddingAngle={3}
              labelLine={false}
              label={({ name, percent }) =>
                `${name} ${((percent ??0) * 100).toFixed(0)}%`
              }
              animationDuration={1000}
              filter="url(#pieShadow)"
            >

              {chartData.map((item, index) => (
                <Cell
                  key={item.name}
                  fill={COLORS[index % COLORS.length]}
                  stroke="#ffffff"
                  strokeWidth={3}
                />
              ))}

            </Pie>

            <Tooltip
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

            <Legend
              verticalAlign="bottom"
              iconType="circle"
              wrapperStyle={{
                paddingTop: "15px",
                fontSize: "12px",
                fontWeight: 600,
              }}
            />

          </PieChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default PieChartBox;