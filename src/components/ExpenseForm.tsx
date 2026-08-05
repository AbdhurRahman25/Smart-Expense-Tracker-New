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

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();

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
        className='max-w-xl max-auto mt-10 bg-white shadow-lg 
        rounded-xl p-6'>

            <h2 className='text-2xl font-bold mb-6 text-center'>
                Add Expense
            </h2>

            {/* Category */}
            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className='w-full border rounded-lg p-3 mb-4'>

                <option value="">Select Category</option>
                <option value="Food">Food 🍔</option>
                <option value="Travel">Travel 🚁</option>
                <option value="Bills">Bills 💡</option>
                <option value="Others">Others ❓</option>

            </select>

            {/* Amount */}
            <input
                type="number"
                placeholder='Enter Amount...'
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className='w-full border rounded-lg p-3 mb-4' />

            {/* Date */}
            <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className='w-full border rounded-lg p-3 mb-4' />

            {/* Note */}
            <textarea
                placeholder="Enter Note"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className='w-full border rounded-lg p-3 mb-4' />

            {/* Add Button */}
            <button 
            type='submit'
            className='w-full bg-blue-600 text-white p-3
            rounded-lg hover:bg-blue-700'>
               {editingExpense ? "Update Expense" : "Add Expense"}
            </button>
        </form>
    );
}

export default ExpenseForm;
