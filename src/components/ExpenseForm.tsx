import { useState, useEffect, useRef } from "react";
import type { Expense } from "../types/expense";
interface ExpenseFormProps {
    onAddExpense: (expense: Expense) => void;
    editingExpense: Expense | null;
}

function ExpenseForm({ onAddExpense, editingExpense }: ExpenseFormProps) {
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState("");
    const [date, setDate] = useState("");
    const [note, setNote] = useState("");
    const amountRef = useRef<HTMLInputElement>(null);
    const dateRef = useRef<HTMLInputElement>(null);
    const noteRef = useRef<HTMLTextAreaElement>(null);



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

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const newErrors = {
            category: "",
            amount: "",
            date: "",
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
            amount: Number(amount),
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

        <div
            className="bg-gradient-to-r
    from-indigo-50
    via-white
    to-blue-100
    rounded-2xl
    p-6
    shadow-xl
    border border-indigo-200"
        >

            <form
                onSubmit={handleSubmit}>

                <h2 className='mb-6 text-3xl font-extrabold text-center bg-gradient-to-r from-cyan-400
            via-blue-500 to-violet-500 bg-clip-text text-transparent'>
                    {editingExpense ? "EDIT EXPENSES" : "ADD NEW EXPENSES"}
                </h2>

                {/* Category */}
                <div className="relative group mb-6">
                    <select
                        value={category}
                        onChange={(e) => {
                            setCategory(e.target.value)
                            setTimeout(() => {
                                amountRef.current?.focus();

                            }, 0);
                        }}

                        className="peer w-full border rounded-xl px-4 pt-6 pb-2 
                hover:scale-[1.03] hover:border-blue-500 hover:ring-2 hover:ring-blue-300
                 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:outline-none focus:border-blue-500
                 transition-all appearance-none"

                    >
                        <option value=""></option>
                        <option value="Shopping">Shopping 🛒</option>
                        <option value="Food">Food 🍔</option>
                        <option value="Travel">Travel 🚁</option>
                        <option value="Bills">Bills 💡</option>
                        <option value="Others">Others ❓</option>
                    </select>

                    <label
  className={`absolute left-4 transition-all duration-300
  ${
    category
      ? "top-1 text-sm text-blue-600 font-semibold"
      : "top-4 text-base text-gray-500"
  }
  group-hover:top-1
  group-hover:text-sm
  group-hover:text-blue-600
  peer-focus:top-1
  peer-focus:text-sm
  peer-focus:text-blue-600`}
>
                        Category
                    </label>
                </div>

                {errors.category && (
                    <p className='text-red-500 text-sm mb-3'>
                        {errors.category}
                    </p>
                )}


                {/* Amount */}
                <div className="relative group mb-6">
                    <input
                        ref={amountRef}
                        type="number"
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                e.preventDefault();
                                dateRef.current?.focus();
                            }
                        }}
                        placeholder=" "

                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}

                        className="peer w-full border rounded-xl px-4 pt-6 pb-2 
                hover:scale-[1.03] hover:border-purple-500 hover:ring-2 hover:ring-purple-300
                 focus:bg-white focus:ring-2 focus:ring-purple-500 focus:outline-none focus:border-purple-500
                 transition-all" />


                    <label className="absolute left-4 top-4 text-gray-500 transition-all duration-300
            group-hover:top-1 group-hover:text-sm group-hover:text-purple-600
            peer-focus:top-1 peer-focus:text-sm peer-focus:text-purple-600
            peer-not-placeholder-shown:top-1 peer-not-placeholder-shown:text-sm peer-not-placeholder-shown: text-purple-600">Enter Amount</label>



                </div>

                {errors.amount && (<p className='text-red-500 
                     text-sm mb-3'>{errors.amount}</p>)}



                {/* Date */}
                <div className="relative group mb-6">
                    <label
                        className="absolute left-4 -top-2 bg-white px-1 text-xs text-green-600"
                    >
                    </label>

                    <input
                        ref={dateRef}
                        type="date"
                        value={date}
                        onChange={(e) => {
                            setDate(e.target.value)
                            setTimeout(() => {
                                noteRef.current?.focus();
                            }, 0);
                        }}
                        className="w-full border rounded-xl px-4 py-3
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
                </div>
                {errors.date && (<p className='text-red-500 
                     text-sm mb-3'>{errors.date}</p>)}


                {/* Note */}
                <div className="relative group mb-6">
                    <textarea
                        ref={noteRef}
                        value={note}
                        onChange={(e) =>{const value = e.target.value; setNote(value.charAt(0).toLocaleUpperCase()+value.slice(1));}}
                        placeholder=" "
                        className="peer w-full rounded-xl border border-gray-300
    px-4 pt-6 pb-2 h-24 resize-none
    hover:scale-[1.03]
    hover:border-pink-500
    hover:ring-2
    hover:ring-pink-300
    focus:ring-2
    focus:ring-pink-500
    focus:outline-none
    transition-all"
                    />

                    <label
                        className="absolute left-4 top-4 text-gray-500 transition-all duration-300
    group-hover:top-1 group-hover:text-sm group-hover:text-pink-600
    peer-focus:top-1 peer-focus:text-sm peer-focus:text-pink-600
    peer-not-placeholder-shown:top-1 peer-not-placeholder-shown:text-sm peer-not-placeholder-shown: text-pink-600"
                    >
                        Enter Note
                    </label>
                </div>
                {/* Add Button */}
                <button
                    type='submit'
                    className='w-full py-3 rounded-2xl text-white
font-semibold text-lg
bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500
shadow-lg hover:scale-105 hover:shadow-xl
transition-all duration-300'>
                    {editingExpense ? "UPDATE EXPENSES" : "ADD EXPENSES"}
                </button>
            </form>

        </div>


    );
}

export default ExpenseForm;
