import React, { useEffect, useState } from "react";
import {
  FaArrowDown,
  FaEdit,
  FaTrash,
  FaWallet,
  FaReceipt,
  FaSearch,
  FaFilter,
  FaCalendarAlt,
  FaPlus,
  FaTimes,
} from "react-icons/fa";

import api from "../services/api";

function Expense() {
  // ===========================
  // State
  // ===========================

  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    category: "",
    date: "",
    description: "",
  });

  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);

  // Search & Filters
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [minAmount, setMinAmount] = useState("");
  const [maxAmount, setMaxAmount] = useState("");
  const [sort, setSort] = useState("latest");

  // ===========================
  // Fetch Expenses
  // ===========================

  const fetchExpenses = async (searchValue = "") => {
    try {
      setLoading(true);

      const response = await api.get("/expenses", {
        params: {
          search: searchValue,
          category: categoryFilter,
          from_date: fromDate,
          to_date: toDate,
          min_amount: minAmount || undefined,
          max_amount: maxAmount || undefined,
          sort,
        },
      });

      setExpenses(response.data.expenses || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchExpenses(search);
  }, [
    search,
    categoryFilter,
    fromDate,
    toDate,
    minAmount,
    maxAmount,
    sort,
  ]);

  // ===========================
  // Form Handlers
  // ===========================

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const resetForm = () => {
    setFormData({
      title: "",
      amount: "",
      category: "",
      date: "",
      description: "",
    });

    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await api.put(`/expense/${editingId}`, formData);
        alert("Expense Updated Successfully!");
      } else {
        await api.post("/expense", formData);
        alert("Expense Added Successfully!");
      }

      resetForm();
      fetchExpenses(search);
    } catch (error) {
      console.error(error);

      alert(
        editingId
          ? "Failed to update expense"
          : "Failed to add expense"
      );
    }
  };

  const editExpense = (expense) => {
    setEditingId(expense.id);

    setFormData({
      title: expense.title,
      amount: expense.amount,
      category: expense.category,
      date: expense.date,
      description: expense.description || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const deleteExpense = async (id) => {
    if (!window.confirm("Delete this expense?")) return;

    try {
      await api.delete(`/expense/${id}`);

      alert("Expense Deleted Successfully!");

      fetchExpenses(search);
    } catch (error) {
      console.error(error);
      alert("Failed to delete expense");
    }
  };

  // ===========================
  // Statistics
  // ===========================

  const totalExpense = expenses.reduce(
    (total, expense) =>
      total + Number(expense.amount || 0),
    0
  );

  const averageExpense =
    expenses.length > 0
      ? totalExpense / expenses.length
      : 0;

  // ===========================
  // Clear Filters
  // ===========================

  const clearFilters = () => {
    setSearch("");
    setCategoryFilter("");
    setFromDate("");
    setToDate("");
    setMinAmount("");
    setMaxAmount("");
    setSort("latest");
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8">

      {/* =====================================================
          Header
      ===================================================== */}

      <div className="mb-8">

        <div className="bg-gradient-to-r from-red-600 via-rose-600 to-orange-600 rounded-2xl p-7 text-white shadow-xl">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

            <div>

              <div className="flex items-center gap-3 mb-2">

                <div className="bg-white/20 p-3 rounded-xl">
                  <FaReceipt className="text-2xl" />
                </div>

                <span className="text-red-100 font-medium">
                  Expense Management
                </span>

              </div>

              <h1 className="text-3xl md:text-4xl font-bold">
                Manage Your Expenses
              </h1>

              <p className="text-red-100 mt-2">
                Track, filter and manage your spending easily.
              </p>

            </div>

            <div className="bg-white/10 border border-white/20 rounded-xl px-5 py-4">

              <p className="text-red-100 text-sm">
                Current Expenses
              </p>

              <p className="text-3xl font-bold">
                ₹ {totalExpense.toLocaleString("en-IN")}
              </p>

            </div>

          </div>

        </div>

      </div>


      {/* =====================================================
          Statistics
      ===================================================== */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

        {/* Total Expense */}

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-slate-500">
                Total Expense
              </p>

              <h2 className="text-2xl font-bold text-slate-800 mt-1">
                ₹ {totalExpense.toLocaleString("en-IN")}
              </h2>

            </div>

            <div className="bg-red-100 text-red-600 p-4 rounded-xl">
              <FaArrowDown className="text-xl" />
            </div>

          </div>

        </div>


        {/* Records */}

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-slate-500">
                Expense Records
              </p>

              <h2 className="text-2xl font-bold text-slate-800 mt-1">
                {expenses.length}
              </h2>

            </div>

            <div className="bg-orange-100 text-orange-600 p-4 rounded-xl">
              <FaReceipt className="text-xl" />
            </div>

          </div>

        </div>


        {/* Average */}

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-slate-500">
                Average Expense
              </p>

              <h2 className="text-2xl font-bold text-slate-800 mt-1">
                ₹{" "}
                {averageExpense.toLocaleString("en-IN", {
                  maximumFractionDigits: 0,
                })}
              </h2>

            </div>

            <div className="bg-purple-100 text-purple-600 p-4 rounded-xl">
              <FaWallet className="text-xl" />
            </div>

          </div>

        </div>

      </div>


      {/* =====================================================
          Search & Filters
      ===================================================== */}

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-8">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-5">

          <div className="flex items-center gap-3">

            <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
              <FaFilter />
            </div>

            <div>

              <h2 className="text-xl font-bold text-slate-800">
                Search & Filters
              </h2>

              <p className="text-sm text-slate-500">
                Find your expenses quickly.
              </p>

            </div>

          </div>

          <button
            onClick={clearFilters}
            className="flex items-center justify-center gap-2 text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-lg transition"
          >
            <FaTimes />
            Clear Filters
          </button>

        </div>


        {/* Search */}

        <div className="relative mb-5">

          <FaSearch className="absolute left-4 top-4 text-slate-400" />

          <input
            type="text"
            placeholder="Search by title or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-slate-300 rounded-xl p-3 pl-11 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

        </div>


        {/* Filters */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

          <input
            type="text"
            placeholder="Category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="border border-slate-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <div className="relative">

            <FaCalendarAlt className="absolute left-4 top-4 text-slate-400" />

            <input
              type="date"
              value={fromDate}
              onChange={(e) => setFromDate(e.target.value)}
              className="w-full border border-slate-300 rounded-xl p-3 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

          <div className="relative">

            <FaCalendarAlt className="absolute left-4 top-4 text-slate-400" />

            <input
              type="date"
              value={toDate}
              onChange={(e) => setToDate(e.target.value)}
              className="w-full border border-slate-300 rounded-xl p-3 pl-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

          </div>

          <input
            type="number"
            placeholder="Minimum Amount"
            value={minAmount}
            onChange={(e) => setMinAmount(e.target.value)}
            className="border border-slate-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            type="number"
            placeholder="Maximum Amount"
            value={maxAmount}
            onChange={(e) => setMaxAmount(e.target.value)}
            className="border border-slate-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border border-slate-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="latest">
              Latest First
            </option>

            <option value="oldest">
              Oldest First
            </option>
          </select>

        </div>

      </div>


      {/* =====================================================
          Add / Edit Expense
      ===================================================== */}

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-8">

        <div className="flex items-center gap-3 mb-6">

          <div className="bg-red-100 text-red-600 p-3 rounded-xl">

            {editingId ? (
              <FaEdit />
            ) : (
              <FaPlus />
            )}

          </div>

          <div>

            <h2 className="text-xl font-bold text-slate-800">

              {editingId
                ? "Edit Expense"
                : "Add New Expense"}

            </h2>

            <p className="text-sm text-slate-500">
              {editingId
                ? "Update your expense information."
                : "Enter details about your spending."}
            </p>

          </div>

        </div>


        <form onSubmit={handleSubmit}>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {/* Title */}

            <div>

              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Expense Title
              </label>

              <input
                type="text"
                name="title"
                placeholder="e.g. Grocery Shopping"
                value={formData.title}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-red-500"
                required
              />

            </div>


            {/* Amount */}

            <div>

              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Amount
              </label>

              <div className="relative">

                <span className="absolute left-4 top-3 text-slate-500 font-semibold">
                  ₹
                </span>

                <input
                  type="number"
                  name="amount"
                  placeholder="Enter amount"
                  value={formData.amount}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  className="w-full border border-slate-300 rounded-xl p-3 pl-9 focus:outline-none focus:ring-2 focus:ring-red-500"
                  required
                />

              </div>

            </div>


            {/* Category */}

            <div>

              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Category
              </label>

              <input
                type="text"
                name="category"
                placeholder="e.g. Food, Travel, Shopping"
                value={formData.category}
                onChange={handleChange}
                className="w-full border border-slate-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-red-500"
                required
              />

            </div>


            {/* Date */}

            <div>

              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Date
              </label>

              <div className="relative">

                <FaCalendarAlt className="absolute left-4 top-4 text-slate-400" />

                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full border border-slate-300 rounded-xl p-3 pl-10 focus:outline-none focus:ring-2 focus:ring-red-500"
                  required
                />

              </div>

            </div>

          </div>


          {/* Description */}

          <div className="mt-5">

            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Description
            </label>

            <textarea
              name="description"
              placeholder="Add a short description..."
              value={formData.description}
              onChange={handleChange}
              rows="4"
              className="w-full border border-slate-300 rounded-xl p-3 resize-none focus:outline-none focus:ring-2 focus:ring-red-500"
              required
            />

          </div>


          {/* Buttons */}

          <div className="flex flex-col sm:flex-row gap-3 mt-6">

            <button
              type="submit"
              className={`flex-1 text-white font-semibold p-3 rounded-xl transition shadow-md ${
                editingId
                  ? "bg-blue-600 hover:bg-blue-700"
                  : "bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-700 hover:to-rose-700"
              }`}
            >

              {editingId
                ? "Update Expense"
                : "Add Expense"}

            </button>


            {editingId && (

              <button
                type="button"
                onClick={() => {
                  setEditingId(null);

                  setFormData({
                    title: "",
                    amount: "",
                    category: "",
                    date: "",
                    description: "",
                  });
                }}
                className="sm:w-32 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold rounded-xl transition"
              >
                Cancel
              </button>

            )}

          </div>

        </form>

      </div>


      {/* =====================================================
          Expense History
      ===================================================== */}

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">

        <div className="p-6 border-b border-slate-200">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

            <div>

              <h2 className="text-2xl font-bold text-slate-800">
                Expense History
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                View and manage your expense records.
              </p>

            </div>

            <div className="bg-red-50 text-red-700 px-4 py-2 rounded-lg text-sm font-semibold">
              {expenses.length} Records
            </div>

          </div>

        </div>


        {loading ? (

          <div className="p-10 text-center">

            <div className="w-10 h-10 border-4 border-red-600 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>

            <p className="text-slate-500">
              Loading expenses...
            </p>

          </div>

        ) : expenses.length === 0 ? (

          <div className="p-12 text-center">

            <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">

              <FaReceipt className="text-2xl text-slate-400" />

            </div>

            <h3 className="text-lg font-semibold text-slate-700">
              No Expenses Found
            </h3>

            <p className="text-sm text-slate-500 mt-1">
              Try changing your filters or add a new expense.
            </p>

          </div>

        ) : (

          <div className="overflow-x-auto">

            <table className="w-full">

              <thead>

                <tr className="bg-slate-50 border-b border-slate-200">

                  <th className="p-4 text-left text-sm font-semibold text-slate-600">
                    Title
                  </th>

                  <th className="p-4 text-left text-sm font-semibold text-slate-600">
                    Amount
                  </th>

                  <th className="p-4 text-left text-sm font-semibold text-slate-600">
                    Category
                  </th>

                  <th className="p-4 text-left text-sm font-semibold text-slate-600">
                    Date
                  </th>

                  <th className="p-4 text-left text-sm font-semibold text-slate-600">
                    Description
                  </th>

                  <th className="p-4 text-center text-sm font-semibold text-slate-600">
                    Actions
                  </th>

                </tr>

              </thead>


              <tbody>

                {expenses.map((expense) => (

                  <tr
                    key={expense.id}
                    className="border-b border-slate-100 hover:bg-red-50/30 transition"
                  >

                    <td className="p-4">

                      <p className="font-semibold text-slate-800">
                        {expense.title}
                      </p>

                    </td>


                    <td className="p-4">

                      <span className="font-bold text-red-600">
                        ₹{" "}
                        {Number(expense.amount).toLocaleString(
                          "en-IN"
                        )}
                      </span>

                    </td>


                    <td className="p-4">

                      <span className="bg-orange-50 text-orange-700 px-3 py-1 rounded-full text-sm font-medium">
                        {expense.category}
                      </span>

                    </td>


                    <td className="p-4 text-slate-600 whitespace-nowrap">
                      {expense.date}
                    </td>


                    <td className="p-4 text-slate-600 max-w-xs">

                      <div className="truncate">
                        {expense.description || "-"}
                      </div>

                    </td>


                    <td className="p-4">

                      <div className="flex justify-center gap-2">

                        <button
                          onClick={() => editExpense(expense)}
                          className="bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white p-2.5 rounded-lg transition"
                          title="Edit Expense"
                        >
                          <FaEdit />
                        </button>


                        <button
                          onClick={() => deleteExpense(expense.id)}
                          className="bg-red-50 text-red-600 hover:bg-red-600 hover:text-white p-2.5 rounded-lg transition"
                          title="Delete Expense"
                        >
                          <FaTrash />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

    </div>
  );
}

export default Expense;