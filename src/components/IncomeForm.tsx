
import { useState } from "react";

interface IncomeFormProps {
  onAddIncome: (amount: number) => void;
}

const toTitleCase = (value: string) => {
  return value.replace(/\b\w/g, (char) => char.toUpperCase());
};

function IncomeForm({ onAddIncome }: IncomeFormProps) {
  const [amount, setAmount] = useState("");
  const [incomeType, setIncomeType] = useState("");
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [note, setNote] = useState("");

  const formatAmount = (value: string) => {
    const digits = value.replace(/[^0-9.]/g, "");
    const parts = digits.split(".");
    const formatted = Number(parts[0] || 0).toLocaleString("en-IN");

    return parts.length > 1
      ? `${formatted}.${parts[1]}`
      : digits ? formatted : "";
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const incomeAmount = Number(amount.replace(/,/g, ""));

    if (
      !amount ||
      !Number.isFinite(incomeAmount) ||
      incomeAmount <= 0 ||
      !incomeType.trim() ||
      !date
    ) {
      return;
    }

    onAddIncome(incomeAmount);

    setAmount("");
    setIncomeType("");
    setDate(new Date().toISOString().split("T")[0]);
    setNote("");
  };

  return (
    <div className="bg-gradient-to-r from-green-50 via-white to-emerald-100 rounded-2xl p-6 shadow-xl border border-green-200">
      <form onSubmit={handleSubmit}>
        <h2 className="mb-6 text-3xl font-extrabold text-center bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 bg-clip-text text-transparent">
          ADD NEW INCOME
        </h2>

        {/* Amount */}
        <div className="mb-4">
          <input
            type="text"
            inputMode="decimal"
            required
            placeholder="Amount (₹)"
            value={amount}
            onChange={(e) => setAmount(formatAmount(e.target.value))}
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:outline-none transition-all"
          />
        </div>

        {/* Income Name */}
        <div className="mb-4">
          <input
            type="text"
            required
            placeholder="Enter Your Salary & others..."
            value={incomeType}
            onChange={(e) => setIncomeType(toTitleCase(e.target.value))}
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:outline-none transition-all"
          />
        </div>

        {/* Date */}
        <div className="mb-4">
          <input
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:outline-none transition-all"
          />
        </div>

        {/* Note */}
        <div className="mb-6">
          <textarea
            placeholder="Note (Optional)"
            value={note}
            onChange={(e) => setNote(toTitleCase(e.target.value))}
            rows={3}
            className="w-full border rounded-xl px-4 py-3 focus:ring-2 focus:ring-green-500 focus:outline-none transition-all resize-none"
          />
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-2xl text-white font-semibold text-lg bg-gradient-to-r from-green-400 via-emerald-500 to-teal-500 shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300"
        >
          + ADD INCOME
        </button>

        <p className="text-center text-sm text-gray-500 mt-4">
          Added income will automatically increase your budget.
        </p>
      </form>
    </div>
  );
}

export default IncomeForm;
