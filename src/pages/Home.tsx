import {useState, useEffect, useRef} from "react";
import type {Expense} from "../types/expense";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import SummaryCards from "../components/SummaryCards";
import {Toaster, toast} from "react-hot-toast";
import BarChartBox from "../components/BarChartBox";
import PieChartBox from "../components/PieChartBox";
import {useReactToPrint} from "react-to-print";


function Home(){

    const pdfRef = useRef<HTMLDivElement>(null);
    const handlePrint = useReactToPrint({
        contentRef: pdfRef,
        documentTitle: "Expense Report",
    });

    const [expenses, setExpenses] = useState<Expense[]>(()=>{
        const savedExpenses = localStorage.getItem("expenses");
        return savedExpenses ? JSON.parse(savedExpenses):[];
    });

    const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
    const [search, setSearch] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("All");
    const [sortBy, setSortBy] = useState("latest");
    const [budget, setBudget] = useState<number>(() => {
         const savedBudget = localStorage.getItem("budget");
         return savedBudget ? Number(savedBudget) : 0;
    });

    // Add Expense
    const addExpense = (expense: Expense) => {if (editingExpense) {
        setExpenses((prevExpenses) => prevExpenses.map((item) =>
        item.id === expense.id ? expense : item
      )
     );
       toast.success("Expense updated successfully!");
          setEditingExpense(null);
     } else {
          setExpenses((prevExpenses) => [...prevExpenses, expense]);
       toast.success("Expense added successfully!");
      }
    };

    // Edit Expense
    const editExpense = (expense:Expense) =>{
          setEditingExpense(expense);
    };

    // Delete Expense
    const deleteExpense = (id: string) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this expense?");

            if (!confirmDelete) return;

           setExpenses((prevExpenses) => prevExpenses.filter
           ((expense)=> expense.id !== id));

             toast.success("Expense deleted successfully!");
    }

    const exportCSV = () => {
      const headers = ["Category", "Amount", "Date", "Note"];
      const rows = expenses.map((expense) => [
                   expense.category,
                   expense.amount,
                   expense.date.split("-").reverse().join("-"),
                   expense.note,
                  ]);

     const csvContent = [ headers.join(","),
              ...rows.map((row) => row.join(",")),
              ].join("\n");

      const blob = new Blob([csvContent], {
                  type: "text/csv;charset=utf-8;",
                 });

      const url = URL.createObjectURL(blob);

      const link = document.createElement("a");
           link.href = url;
           link.download = "expenses.csv";
           link.click();
           URL.revokeObjectURL(url);
    };

      const totalExpense = expenses.reduce((sum, expense) => sum + expense.amount,0);

      const remainingBudget = budget - totalExpense;

      const budgetPercentage = budget > 0? Math.min((totalExpense / budget) * 100, 100): 0;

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

             case "high":
                 return b.amount - a.amount;

             default:
                 return 0;

           }
        });

        useEffect(() => {
             localStorage.setItem("expenses",JSON.stringify(expenses));
             localStorage.setItem("budget", budget.toString());
                  },[expenses, budget]);

    return(
    <>
      <div className="min-h-screen bg-gray-100 p-5" ref={pdfRef}>
           <Toaster position="top-right" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
           <div className="lg:col-span-1">
               <ExpenseForm onAddExpense={addExpense} editingExpense={editingExpense} />
           </div>
              
       <div className="lg:cols-span-2">
        <input type="number"
                  placeholder="Enter Budget"
                  value={budget || ""}
                  onChange={(e) => setBudget(Number(e.target.value))}
                  className="w-full border rounded-lg p-3 mb-4"
             />

      <div className="flex justify-between mb-2">

         <div className="bg-white rounded-xl shadow-lg p-5 mt-6">

         <h2 className="text-xl font-bold mb-4">Budget Tracker</h2>
         

    
          <span>Total Expense</span>
          <span>₹{totalExpense}</span>
      </div>

      <div className="flex justify-between mb-2">
          <span>Remaining</span>

          </div>

          <span className={remainingBudget >= 0
                 ? "text-green-600 font-bold"
                 : "text-red-600 font-bold"
                }
            >
              ₹{remainingBudget}
          </span>
      </div>

      <div className="w-full bg-gray-200 rounded-full h-4 mt-4">
         <div className="bg-blue-600 h-4 rounded-full"
          style={{width: `${budgetPercentage}%`,}}>
         </div>
      </div>

        {remainingBudget < 0 && (
          <p className="text-red-600 mt-3 font-semibold">
               Budget Exceeded!
          </p>
       )}


               
         </div>
         </div>
           <SummaryCards expenses={expenses} />

     

           
           

      

      <ExpenseList 
            expenses={filteredExpenses}
            onDeleteExpense={deleteExpense}
           onEditExpense={editExpense} />

        <div className="flex justify-end mt-4">
            <button
                onClick={exportCSV}
                className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-lg"
                  >
                 Export CSV
               </button>

            <button
                onClick={handlePrint}
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg ml-4"
              >
                Export PDF
              </button>
            </div>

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
                 <option value="Shopping">Shopping</option>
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
                 
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                 <BarChartBox expenses={expenses} />
                 <PieChartBox expenses={expenses} />
                 </div>

            
        </div>

        </>
        
    );
}

export default Home;