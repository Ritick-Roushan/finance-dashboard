import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

const AddTransaction = () => {
  const { addTransaction, role } = useContext(AppContext);

  const [form, setForm] = useState({
    date: "",
    amount: "",
    category: "",
    type: "expense",
  });

  if (role !== "admin") return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.date || !form.amount || !form.category.trim()) {
      alert("Please fill all fields");
      return;
    }

    addTransaction(form);

    setForm({
      date: "",
      amount: "",
      category: "",
      type: "expense",
    });
  };

  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm p-4 sm:p-6 lg:p-8 mt-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5 sm:mb-6">
        <h2 className="text-lg sm:text-xl lg:text-2xl font-semibold text-gray-900 dark:text-white">
          Add New Transaction
        </h2>

        <span className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full w-fit">
          Admin Only
        </span>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5 lg:gap-6 items-end"
      >
        {/* Date */}
        <div className="sm:col-span-1 lg:col-span-2">
          <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1.5 sm:mb-2">
            Date
          </label>
          <input
            type="date"
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
            required
          />
        </div>

        {/* Amount */}
        <div className="sm:col-span-1 lg:col-span-2">
          <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1.5 sm:mb-2">
            Amount (₹)
          </label>
          <input
            type="number"
            placeholder="0.00"
            value={form.amount}
            onChange={(e) =>
              setForm({ ...form, amount: Number(e.target.value) })
            }
            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
            min="0"
            required
          />
        </div>

        {/* Category */}
        <div className="sm:col-span-2 lg:col-span-4">
          <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1.5 sm:mb-2">
            Category
          </label>
          <input
            type="text"
            placeholder="e.g., Groceries, Salary, Rent, Travel"
            value={form.category}
            onChange={(e) =>
              setForm({ ...form, category: e.target.value })
            }
            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm"
            required
          />
        </div>

        {/* Type */}
        <div className="sm:col-span-1 lg:col-span-2">
          <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-1.5 sm:mb-2">
            Type
          </label>
          <select
            value={form.type}
            onChange={(e) =>
              setForm({ ...form, type: e.target.value })
            }
            className="w-full px-3 sm:px-4 py-2.5 sm:py-3 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all text-sm cursor-pointer"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>

        {/* Button */}
        <div className="sm:col-span-2 lg:col-span-2">
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold py-3 rounded-2xl transition-all flex items-center justify-center gap-2 shadow-sm hover:shadow-lg"
          >
            Add Transaction
            <span className="text-lg sm:text-xl">+</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddTransaction;