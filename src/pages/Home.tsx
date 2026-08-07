import {useState, useEffect, useRef} from "react";
import type {Expense} from "../types/expense";
import ExpenseForm from "../components/ExpenseForm";
import ExpenseList from "../components/ExpenseList";
import SummaryCards from "../components/SummaryCards";
import {Toaster, toast} from "react-hot-toast";
import BarChartBox from "../components/BarChartBox";
import PieChartBox from "../components/PieChartBox";
import Swal from "sweetalert2";
import FilterBar from "../components/FilterBar";
import BudgetTracker from "../components/BudgetTracker";


function Home(){

   
   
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
  Swal.fire({
    title: "Delete Expense?",
    text: "This expense will be permanently deleted.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#dc2626",
    cancelButtonColor: "#6b7280",
    confirmButtonText: "Yes, Delete",
  }).then((result) => {
    if (result.isConfirmed) {
      setExpenses((prevExpenses) =>
        prevExpenses.filter((expense) => expense.id !== id)
      );

      toast.success("Expense deleted successfully!");
    }
  });
};

const clearAllExpenses = () => {
  Swal.fire({
    title: "Clear All Expenses?",
    text: "This will delete all expenses.",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes",
  }).then((result) => {
    if (result.isConfirmed) {
      setExpenses([]);
      toast.success("All expenses deleted");
    }
  });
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
      
           <Toaster position="top-right" />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6 items-stretch">
          <div className=" bg-white rounded-3xl shadow-xl p-6 hover:scale-[1.03] transition-all 
           border border-gray-200 h-full w-full hover:shadow-2xl duration-300">
           
               <ExpenseForm onAddExpense={addExpense} editingExpense={editingExpense} />

               </div>

        {/* <div className="bg-white rounded-3xl shadow-xl p-6 h-full w-full border border-gray-200 
        hover:scale-[1.03] transition-all duration-300 space-y-5 hover:shadow-2xl"> */}
        <div className=" bg-white rounded-3xl shadow-xl p-6 hover:scale-[1.03] transition-all 
           border border-gray-200 h-full w-full hover:shadow-2xl duration-300">
               <FilterBar 
                 search={search}
                 setSearch={setSearch}
                 categoryFilter={categoryFilter}
                 setCategoryFilter={setCategoryFilter}
                 sortBy={sortBy}
                 setSortBy={setSortBy}
                 totalEntries={expenses.length}
               />
               </div>
               
              <div className=" bg-white rounded-3xl shadow-xl p-6 hover:scale-[1.03] transition-all 
           border border-gray-200 h-full w-full hover:shadow-2xl duration-300">
                <BudgetTracker budget={budget}
                               setBudget={setBudget}
                               totalExpense={totalExpense}
                               remainingBudget={remainingBudget}
                               budgetPercentage={budgetPercentage}
                />
            </div>
                </div>
                

              

           <ExpenseList 
            expenses={filteredExpenses}
            onDeleteExpense={deleteExpense}
           onEditExpense={editExpense} />
              
       
           <SummaryCards expenses={expenses} />

           <BudgetTracker
  budget={budget}
  setBudget={setBudget}
  totalExpense={totalExpense}
  remainingBudget={remainingBudget}
  budgetPercentage={budgetPercentage}
/>

           

          


           
           

      

      

           <button onClick={clearAllExpenses}
            className="bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-lg mt-4">
                🗑️ Clear All Expenses
            </button>

       
           
                 
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
                 <BarChartBox expenses={expenses} />
                 <PieChartBox expenses={expenses} />
                 </div>

            
        

        </>
        
    );
}

export default Home;