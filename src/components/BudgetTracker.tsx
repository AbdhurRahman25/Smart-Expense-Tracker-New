
interface BudgetTrackerProps {
  budget: number;
  setBudget: React.Dispatch<React.SetStateAction<number>>;
  totalExpense: number;
  remainingBudget: number;
  budgetPercentage: number;
}

function BudgetTracker({
  budget,
  setBudget,
  totalExpense,
  remainingBudget,
  budgetPercentage,
}: BudgetTrackerProps) {

  const handleBudgetChange = (value: string) => {
    const cleanedValue = value.replace(/,/g, "");

    if (cleanedValue === "") {
      setBudget(0);
      return;
    }

    if (!/^\d*\.?\d*$/.test(cleanedValue)) return;

    setBudget(Number(cleanedValue));
  };

  return (
    <div className="bg-gradient-to-r from-green-50 via-white to-emerald-100 rounded-2xl p-6 shadow-xl border border-green-200 px-5 py-3">

      <h2 className="text-3xl font-extrabold text-center mb-6 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">
        Budget Tracker
      </h2>

      {/* Budget Input */}
      <div className="relative group mb-6">
        <input
          type="text"
          inputMode="decimal"
          placeholder=" "
          value={
            budget
              ? budget.toLocaleString("en-IN", {
                  maximumFractionDigits: 2,
                })
              : ""
          }
          onChange={(e) => handleBudgetChange(e.target.value)}
          className="peer w-full border rounded-xl px-4 pt-6 pb-2
          hover:scale-[1.03]
          hover:border-green-500
          hover:ring-2
          hover:ring-green-300
          focus:ring-2
          focus:ring-green-500
          focus:border-green-500
          focus:outline-none
          transition-all"
        />

        <label
          className="absolute left-4 top-4 text-gray-500 transition-all duration-300
          group-hover:top-1 group-hover:text-sm group-hover:text-green-600
          peer-focus:top-1 peer-focus:text-sm peer-focus:text-green-600
          peer-not-placeholder-shown:top-1
          peer-not-placeholder-shown:text-sm
          peer-not-placeholder-shown:text-green-600"
        >
          Enter Budget
        </label>
      </div>

      {/* Total Expense */}
      <div className="flex justify-between text-lg font-semibold mb-4">
        <span>Total Expense</span>
        <span className="text-red-600">
          ₹{totalExpense.toLocaleString("en-IN")}
        </span>
      </div>

      {/* Remaining */}
      <div className="flex justify-between text-lg font-semibold mb-4">
        <span>Remaining</span>

        <span className={remainingBudget >= 0 ? "text-green-600" : "text-red-600"}>
          ₹{remainingBudget.toLocaleString("en-IN")}
        </span>
      </div>

      {/* Progress */}
      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
        <div
          className="bg-gradient-to-r from-green-400 to-green-600 h-4 rounded-full transition-all duration-500"
          style={{
            width: `${budgetPercentage}%`,
          }}
        />
      </div>

      <p className="text-center mt-3 font-semibold">
        {budgetPercentage.toFixed(0)}% Used
      </p>

      {remainingBudget < 0 && (
        <p className="text-center text-red-600 font-bold mt-4">
          ⚠️ Budget Exceeded!
        </p>
      )}
    </div>
  );
}

export default BudgetTracker;
