import {useState, useEffect, use} from "react";
import type {Expense} from "../types/expense";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import SummaryCards from "../components/SummaryCards";

function Home(){

    const [expenses, setExpenses] = useState<Expense[]>(()=>{
        const savedExpenses = localStorage.getItem("expenses");

        return savedExpenses ? JSON.parse(savedExpenses):[];
    });

    const [editingExpense, setEditingExpense] = 
            useState<Expense | null>(null);
    const [search, setSearch] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("All");
    const [sortBy, setSortBy] = useState("latest");

    // Add Expense
    const addExpense = (expense: Expense) => {
  if (editingExpense) {
    setExpenses((prevExpenses) =>
      prevExpenses.map((item) =>
        item.id === expense.id ? expense : item
      )
    );

    setEditingExpense(null);
  } else {
    setExpenses((prevExpenses) => [...prevExpenses, expense]);
  }
};

// Edit Expense
const editExpense = (expense:Expense) =>{
    setEditingExpense(expense);
};

// Delete Expense
    const deleteExpense = (id: string) => {
        setExpenses((prevExpenses) => prevExpenses.filter
    ((expense)=> expense.id !== id));
    }

    // Filter and Search Expenses
   const filteredExpenses = expenses.filter((expense) => {
  const matchesSearch =
    expense.category.toLowerCase().includes(search.toLowerCase()) ||
    expense.note.toLowerCase().includes(search.toLowerCase()) ||
    expense.amount.toString().includes(search);

  const matchesCategory =
    categoryFilter === "All" || expense.category === categoryFilter;

  return matchesSearch && matchesCategory;
})
.sort((a,b) =>{
    switch (sortBy){
        case "latest":
        return new Date(b.date).getTime() - new Date(a.date).getTime();

        case "oldest":
        return new Date(a.date).getTime() - new Date(b.date).getTime();

        case "low":
            return a.amount - b.amount;

            default:
                return 0;

    }
});

useEffect(() => {
    localStorage.setItem("expenses",JSON.stringify(expenses));
},[expenses]);

    return(
        <div className="min-h-screen bg-gray-100 p-5">

            <ExpenseForm
            onAddExpense={addExpense}
            editingExpense={editingExpense} />

            <SummaryCards expenses={expenses} />

            <div className="mt-6 ">
                <h2 className="text-xl font-bold">
                    Total Expense: {expenses.length}
                </h2>
            </div>

            <input
                type="text"
                placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border rounded-lg p-3 mt-4 mb-4" />

                <select
                    value={categoryFilter}
                    onChange={(e) => setCategoryFilter(e.target.value)}
                    className="w-full mb-4 p-3 border rounded-lg"
              >
                 <option value="All">All Categories</option>
                 <option value="Food">Food</option>
                 <option value="Travel">Travel</option>
                 <option value="Bills">Bills</option>
                 <option value="Others">Others</option>
                </select>

                <select
                     value={sortBy}
                     onChange={(e) => setSortBy(e.target.value)}
                     className="w-full mb-4 p-3 border rounded-lg"
                >
                 <option value="latest">Latest First</option>
                 <option value="oldest">Oldest First</option>
                 <option value="high">Highest Amount</option>
                 <option value="low">Lowest Amount</option>
                
                 </select>

            <ExpenseList 
            expenses={filteredExpenses}
            onDeleteExpense={deleteExpense}
            onEditExpense={editExpense} />
        </div>
    );
}

export default Home;