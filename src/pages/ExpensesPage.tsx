import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import type { Expense } from "../types/expense";

function ExpensesPage() {

  const [expenses, setExpenses] = useState<Expense[]>([]);

  const [searchParams] = useSearchParams();

  const navigate = useNavigate();

  const search = searchParams.get("search") || "";
  const categoryFilter = searchParams.get("category") || "All";
  const sortBy = searchParams.get("sort") || "latest";


  // Load expenses from LocalStorage
  useEffect(() => {

    const savedExpenses = localStorage.getItem("expenses");

    if (savedExpenses) {
      setExpenses(JSON.parse(savedExpenses));
    }

  }, []);


  // Filter + Search + Sort
  const filteredExpenses = expenses
    .filter((expense) => {

      const matchesSearch =
        expense.category
          .toLowerCase()
          .includes(search.toLowerCase()) ||

        expense.note
          .toLowerCase()
          .includes(search.toLowerCase()) ||

        expense.amount
          .toString()
          .includes(search);


      const matchesCategory =
        categoryFilter === "All" ||
        expense.category === categoryFilter;


      return matchesSearch && matchesCategory;

    })
    .sort((a, b) => {

      switch (sortBy) {

        case "latest":
          return (
            new Date(b.date).getTime() -
            new Date(a.date).getTime()
          );

        case "oldest":
          return (
            new Date(a.date).getTime() -
            new Date(b.date).getTime()
          );

        case "low":
          return a.amount - b.amount;

        case "high":
          return b.amount - a.amount;

        default:
          return 0;
      }

    });


  // PDF / Print
  const handlePDF = () => {
    window.print();
  };


  return (

    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-blue-100 p-6">

      {/* Header */}

      <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">

        <div>

          <h1 className="text-3xl font-extrabold text-blue-700">

            Expense Details

          </h1>

          <p className="text-gray-500 mt-1">

            Showing filtered expenses

          </p>

        </div>


        <div className="flex gap-3">

          {/* Back */}

          <button
            onClick={() => navigate("/")}
            className="bg-gray-600 hover:bg-gray-700
            text-white font-semibold px-5 py-3
            rounded-xl shadow-lg hover:scale-105
            transition-all duration-300"
          >
            ← Back
          </button>


          {/* PDF */}

          <button
            onClick={handlePDF}
            className="bg-gradient-to-r from-rose-500 via-red-500 to-pink-600
            hover:from-rose-600 hover:via-red-600 hover:to-pink-700
            text-white font-bold px-5 py-3
            rounded-xl shadow-lg hover:shadow-xl
            hover:scale-105 transition-all duration-300"
          >
            📄 PDF
          </button>

        </div>

      </div>


     {/* Filter Information */}

<div className="bg-white/90 backdrop-blur-lg rounded-2xl
                shadow-xl border border-gray-200 p-5 mb-6">

  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

    {/* Search */}

    <div className="bg-blue-50 rounded-xl p-4
                    border border-blue-100">

      <p className="text-sm text-blue-500 font-semibold">
        🔎 Search
      </p>

      <p className="font-bold text-gray-700 mt-1">
        {search || "No Search"}
      </p>

    </div>


    {/* Category */}

    <div className="bg-purple-50 rounded-xl p-4
                    border border-purple-100">

      <p className="text-sm text-purple-500 font-semibold">
        🏷️ Category
      </p>

      <p className="font-bold text-gray-700 mt-1">
        {categoryFilter === "All"
          ? "All Categories"
          : categoryFilter}
      </p>

    </div>


    {/* Sort */}

    <div className="bg-cyan-50 rounded-xl p-4
                    border border-cyan-100">

      <p className="text-sm text-cyan-500 font-semibold">
        ↕️ Sort
      </p>

      <p className="font-bold text-gray-700 mt-1">

        {sortBy === "latest"
          ? "Latest First"
          : sortBy === "oldest"
          ? "Oldest First"
          : sortBy === "low"
          ? "Lowest Amount"
          : "Highest Amount"}

      </p>

    </div>

  </div>

</div>

      {/* Expense Table */}

      <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden">

  {/* Table Header */}
  <div className="bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-600 px-6 py-5">
    <div className="flex justify-between items-center">

      <div>
        <h2 className="text-2xl font-extrabold text-rose-700">
          💳 Expense List
        </h2>

        <p className="text-blue-100 text-sm mt-1">
          Your filtered expense details
        </p>
      </div>

      <span className="bg-white/20 backdrop-blur-md text-white
                       px-4 py-2 rounded-full font-bold shadow">
        {filteredExpenses.length} Entries
      </span>

    </div>
  </div>


  {/* Table */}
  <div className="overflow-x-auto p-5">

    <table className="w-full border-separate border-spacing-y-2">

      <thead>
        <tr className="text-gray-600 text-sm">

          <th className="px-5 py-3 text-left">
            #
          </th>

          <th className="px-5 py-3 text-left">
            Category
          </th>

          <th className="px-5 py-3 text-left">
            Amount
          </th>

          <th className="px-5 py-3 text-left">
            Date
          </th>

          <th className="px-5 py-3 text-left">
            Note
          </th>

        </tr>
      </thead>


      <tbody>

        {filteredExpenses.map((expense, index) => (

          <tr
            key={expense.id}
            className="bg-gray-50 hover:bg-blue-50
                       hover:shadow-md transition-all duration-300
                       hover:scale-[1.005]"
          >

            <td className="px-5 py-4 font-bold text-gray-500
                           rounded-l-xl">
              {index + 1}
            </td>


            <td className="px-5 py-4">

              <span
                className="inline-block bg-gradient-to-r
                           from-blue-100 to-purple-100
                           text-blue-700 px-3 py-1
                           rounded-full text-sm font-semibold"
              >
                {expense.category}
              </span>

            </td>


            <td className="px-5 py-4">

              <span className="text-green-600 font-extrabold text-lg">
                ₹{expense.amount.toLocaleString("en-IN")}
              </span>

            </td>


            <td className="px-5 py-4 text-gray-600 font-medium">

              {new Date(expense.date).toLocaleDateString("en-IN", {
                day: "2-digit",
                month: "short",
                year: "numeric",
              })}

            </td>


            <td className="px-5 py-4 text-gray-500 italic
                           rounded-r-xl">

              {expense.note || "No note"}

            </td>

          </tr>

        ))}

      </tbody>

    </table>

  </div>

</div>

    </div>
  );
}

export default ExpensesPage;