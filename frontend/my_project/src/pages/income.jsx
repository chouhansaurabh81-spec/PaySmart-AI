import { useState, useEffect } from "react";
import {
  FaMoneyBillWave,
  FaPlus,
  FaEdit,
  FaTrash,
  FaArrowUp,
  FaWallet,
  FaCalendarAlt,
} from "react-icons/fa";

import api from "../services/api";

function Income() {
  const [formData, setFormData] = useState({
    title: "",
    amount: "",
    source: "",
    date: "",
    description: "",
  });

  const [incomes, setIncomes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let response;

      if (editingId) {
        response = await api.put(
          `/income/${editingId}`,
          formData
        );

        alert("Income Updated Successfully!");
      } else {
        response = await api.post("/income", formData);

        alert("Income Added Successfully!");
      }

      console.log(response.data);

      await fetchIncomes();

      setFormData({
        title: "",
        amount: "",
        source: "",
        date: "",
        description: "",
      });

      setEditingId(null);
    } catch (error) {
      console.error("Error:", error);

      if (error.response) {
        console.log("Status:", error.response.status);
        console.log("Data:", error.response.data);
      }

      alert(
        editingId
          ? "Failed to update income"
          : "Failed to add income"
      );
    }
  };

  const fetchIncomes = async () => {
    try {
      const response = await api.get("/incomes");

      setIncomes(response.data.incomes || []);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteIncome = async (id) => {
    if (!window.confirm("Are you sure you want to delete this income?")) {
      return;
    }

    try {
      await api.delete(`/income/${id}`);

      alert("Income Deleted Successfully");

      fetchIncomes();
    } catch (error) {
      console.log(error);

      alert("Failed to delete income");
    }
  };

  const editIncome = (income) => {
    setEditingId(income.id);

    setFormData({
      title: income.title,
      amount: income.amount,
      source: income.source,
      date: income.date,
      description: income.description || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const cancelEdit = () => {
    setEditingId(null);

    setFormData({
      title: "",
      amount: "",
      source: "",
      date: "",
      description: "",
    });
  };

  useEffect(() => {
    fetchIncomes();
  }, []);

  // ==========================
  // Statistics
  // ==========================

  const totalIncome = incomes.reduce(
    (total, income) =>
      total + Number(income.amount || 0),
    0
  );

  const averageIncome =
    incomes.length > 0
      ? totalIncome / incomes.length
      : 0;

  return (
    <div className="min-h-screen bg-slate-100 p-4 md:p-8">

      {/* =====================================================
          Header
      ===================================================== */}

      <div className="mb-8">

        <div className="bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 rounded-2xl p-7 text-white shadow-xl">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

            <div>

              <div className="flex items-center gap-3 mb-2">

                <div className="bg-white/20 p-3 rounded-xl">
                  <FaMoneyBillWave className="text-2xl" />
                </div>

                <span className="text-green-100 font-medium">
                  Income Management
                </span>

              </div>

              <h1 className="text-3xl md:text-4xl font-bold">
                Manage Your Income
              </h1>

              <p className="text-green-100 mt-2">
                Add, update and track all your income sources.
              </p>

            </div>

            <div className="bg-white/10 border border-white/20 rounded-xl px-5 py-4">

              <p className="text-green-100 text-sm">
                Total Income
              </p>

              <p className="text-3xl font-bold">
                ₹ {totalIncome.toLocaleString("en-IN")}
              </p>

            </div>

          </div>

        </div>

      </div>


      {/* =====================================================
          Statistics
      ===================================================== */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

        {/* Total Income */}

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-slate-500">
                Total Income
              </p>

              <h2 className="text-2xl font-bold text-slate-800 mt-1">
                ₹ {totalIncome.toLocaleString("en-IN")}
              </h2>

            </div>

            <div className="bg-green-100 text-green-600 p-4 rounded-xl">
              <FaArrowUp className="text-xl" />
            </div>

          </div>

        </div>


        {/* Income Records */}

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-slate-500">
                Income Records
              </p>

              <h2 className="text-2xl font-bold text-slate-800 mt-1">
                {incomes.length}
              </h2>

            </div>

            <div className="bg-blue-100 text-blue-600 p-4 rounded-xl">
              <FaWallet className="text-xl" />
            </div>

          </div>

        </div>


        {/* Average */}

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-slate-500">
                Average Income
              </p>

              <h2 className="text-2xl font-bold text-slate-800 mt-1">
                ₹ {averageIncome.toLocaleString("en-IN", {
                  maximumFractionDigits: 0,
                })}
              </h2>

            </div>

            <div className="bg-purple-100 text-purple-600 p-4 rounded-xl">
              <FaMoneyBillWave className="text-xl" />
            </div>

          </div>

        </div>

      </div>


      {/* =====================================================
          Add / Edit Income Form
      ===================================================== */}

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-8">

        <div className="flex items-center gap-3 mb-6">

          <div className="bg-green-100 text-green-600 p-3 rounded-xl">
            {editingId ? (
              <FaEdit />
            ) : (
              <FaPlus />
            )}
          </div>

          <div>

            <h2 className="text-xl font-bold text-slate-800">

              {editingId
                ? "Edit Income"
                : "Add New Income"}

            </h2>

            <p className="text-sm text-slate-500">
              {editingId
                ? "Update your income information."
                : "Enter details about your new income."}
            </p>

          </div>

        </div>


        <form onSubmit={handleSubmit}>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {/* Title */}

            <div>

              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Income Title
              </label>

              <input
                type="text"
                name="title"
                placeholder="e.g. Monthly Salary"
                className="w-full border border-slate-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                value={formData.title}
                onChange={handleChange}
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
                  className="w-full border border-slate-300 p-3 pl-9 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  value={formData.amount}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  required
                />

              </div>

            </div>


            {/* Source */}

            <div>

              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Income Source
              </label>

              <input
                type="text"
                name="source"
                placeholder="e.g. Salary, Freelancing"
                className="w-full border border-slate-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                value={formData.source}
                onChange={handleChange}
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
                  className="w-full border border-slate-300 p-3 pl-10 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  value={formData.date}
                  onChange={handleChange}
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
              className="w-full border border-slate-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
              rows="4"
              value={formData.description}
              onChange={handleChange}
              required
            />

          </div>


          {/* Buttons */}

          <div className="flex flex-col sm:flex-row gap-3 mt-6">

            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-semibold px-6 py-3 rounded-xl transition shadow-md"
            >

              {editingId
                ? "Update Income"
                : "Add Income"}

            </button>


            {editingId && (

              <button
                type="button"
                onClick={cancelEdit}
                className="sm:w-32 bg-slate-200 hover:bg-slate-300 text-slate-700 font-semibold px-6 py-3 rounded-xl transition"
              >
                Cancel
              </button>

            )}

          </div>

        </form>

      </div>


      {/* =====================================================
          Income Table
      ===================================================== */}

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">

        <div className="p-6 border-b border-slate-200">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

            <div>

              <h2 className="text-2xl font-bold text-slate-800">
                Income History
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                View and manage your income records.
              </p>

            </div>

            <div className="bg-green-50 text-green-700 px-4 py-2 rounded-lg text-sm font-semibold">
              {incomes.length} Records
            </div>

          </div>

        </div>


        {loading ? (

          <div className="p-10 text-center">

            <div className="w-10 h-10 border-4 border-green-600 border-t-transparent rounded-full animate-spin mx-auto mb-3"></div>

            <p className="text-slate-500">
              Loading incomes...
            </p>

          </div>

        ) : incomes.length === 0 ? (

          <div className="p-12 text-center">

            <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">

              <FaMoneyBillWave className="text-2xl text-slate-400" />

            </div>

            <h3 className="text-lg font-semibold text-slate-700">
              No Income Found
            </h3>

            <p className="text-sm text-slate-500 mt-1">
              Add your first income using the form above.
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
                    Source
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

                {incomes.map((income) => (

                  <tr
                    key={income.id}
                    className="border-b border-slate-100 hover:bg-green-50/40 transition"
                  >

                    <td className="p-4">

                      <div className="font-semibold text-slate-800">
                        {income.title}
                      </div>

                    </td>


                    <td className="p-4">

                      <span className="font-bold text-green-600">
                        ₹ {Number(income.amount).toLocaleString("en-IN")}
                      </span>

                    </td>


                    <td className="p-4">

                      <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                        {income.source}
                      </span>

                    </td>


                    <td className="p-4 text-slate-600 whitespace-nowrap">
                      {income.date}
                    </td>


                    <td className="p-4 text-slate-600 max-w-xs">
                      <div className="truncate">
                        {income.description || "-"}
                      </div>
                    </td>


                    <td className="p-4">

                      <div className="flex justify-center gap-2">

                        <button
                          onClick={() => editIncome(income)}
                          className="bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white p-2.5 rounded-lg transition"
                          title="Edit Income"
                        >
                          <FaEdit />
                        </button>


                        <button
                          onClick={() => deleteIncome(income.id)}
                          className="bg-red-50 text-red-600 hover:bg-red-600 hover:text-white p-2.5 rounded-lg transition"
                          title="Delete Income"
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

export default Income;