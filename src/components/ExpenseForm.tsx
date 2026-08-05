import { useState, useEffect } from "react";
import type { Expense } from "../types/expense";
interface ExpenseFormProps{
    onAddExpense: (expense:Expense) => void;
    editingExpense: Expense | null;
}

function ExpenseForm({onAddExpense, editingExpense}: ExpenseFormProps) {
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("");
    const [date, setDate] = useState("");
    const [note, setNote] = useState("");

    useEffect(() => {
        if (editingExpense) {
            setAmount(editingExpense.amount.toString());
            setCategory(editingExpense.category);
            setDate(editingExpense.date);
            setNote(editingExpense.note);
            } 
        }, [editingExpense]);

        const [errors, setErrors] = useState({
            category: "",
            amount: "",
            date: "",
        });

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();

        const newErrors = {
            category:"",
            amount:"",
            date:"",
        };

        if (!category) newErrors.category = "Category is required";
        if (!amount || Number(amount) <= 0) newErrors.amount =
              "Amount must be greater than 0";
        if (!date) newErrors.date = "Date is required";

        setErrors(newErrors);

        if (newErrors.category || newErrors.amount || newErrors.date) {
            return;
        }

        const newExpense: Expense = {
            id: editingExpense ? editingExpense.id : crypto.randomUUID(),
            amount:Number(amount),
            category,
            date,
            note
        };

        onAddExpense(newExpense);

        setAmount("");
        setCategory("");
        setDate("");
        setNote("");
    };



    return (
        <form
        onSubmit={handleSubmit}
        className='max-w-xl mx-auto mt-10 bg-white/90 backdrop-blur shadow-xl 
        border border-gray-100 rounded-2xl p-6 hover:shadow-2xl transition duration-300'>

            <h2 className='text-3xl font-extrabold mb-6 text-center bg-gradient-to-r from-blue-600
            via-purple-600 to-pink-600 bg-clip-text text-transparent drop-shadow-lg'>
                {editingExpense ? "Edit Expense" : "Add New Expense"}
            </h2>

            {/* Category */}
            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className='w-full border border-gray-300 rounded-xl p-3 mb-4 focus:outline-none
                focus:ring-2 focus:ring-blue-500 transition'>

                <option value="">Select Category</option>
                <option value="Shopping">Shopping 🛒</option>
                <option value="Food">Food 🍔</option>
                <option value="Travel">Travel 🚁</option>
                <option value="Bills">Bills 💡</option>
                <option value="Others">Others ❓</option>

            </select>

            
                    {errors.category && (
                        <p className='text-red-500 text-sm mb-3'>
                            {errors.category}
                        </p>
                    )}


            {/* Amount */}
            <input
                type="number"
                placeholder='Enter Amount...'
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className='w-full border border-gray-300 rounded-xl p-3 mb-4 focus:outline-none
                focus:ring-2 focus:ring-purple-500 transition' />

                    {errors.amount && ( <p className='text-red-500 
                     text-sm mb-3'>{errors.amount}</p> )}

            {/* Date */}
            <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className='w-full border border-gray-300 rounded-xl p-3 mb-4 focus:outline-none
                focus:ring-2 focus:ring-green-500 transition' />

                 {errors.date && ( <p className='text-red-500 
                     text-sm mb-3'>{errors.date}</p> )}


            {/* Note */}
            <textarea
                placeholder="Enter Note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className='w-full border border-gray-300 rounded-xl p-3 mb-4 h-28 resize-none focus:outline-none
                focus:ring-2 focus:ring-pink-500 transition' />

            {/* Add Button */}
            <button 
            type='submit'
            className='w-full p-3 rounded-xl text-white font-bold
            bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600
            shadow-lg hover:scale-105 transition duration-300'>
               {editingExpense ? "Update Expense" : "Add Expense"}
            </button>
        </form>
    );
}

export default ExpenseForm;
