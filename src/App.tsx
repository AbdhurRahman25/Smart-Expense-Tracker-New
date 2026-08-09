import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ExpensesPage from "./pages/ExpensesPage";

function App() {
  return (
    <BrowserRouter>

      <div className="w-full flex justify-center">
        <div className="w-fit bg-amber-100 rounded-xl p-6 shadow-lg">

          <h1
            className="text-4xl md:text-5xl font-extrabold text-center
            bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600
            bg-clip-text text-transparent drop-shadow-lg"
          >
            Smart Expense Tracker
          </h1>

          <p className="text-center text-gray-500 text-lg mb-10">
            Track your expenses, Manage your budget and Analyze your spending
          </p>

        </div>
      </div>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/expenses" element={<ExpensesPage />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;