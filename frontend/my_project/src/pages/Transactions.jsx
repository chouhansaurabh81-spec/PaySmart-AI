import { useEffect, useState } from "react";
import {
  FaExchangeAlt,
  FaArrowUp,
  FaArrowDown,
  FaFileInvoiceDollar,
  FaSearch,
  FaFilter,
  FaCheckCircle,
  FaClock,
  FaWallet,
} from "react-icons/fa";

import api from "../services/api";

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  // ==============================
  // Fetch Transactions
  // ==============================

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      setLoading(true);

      const res = await api.get("/transactions");

      setTransactions(res.data || []);
      setFilteredTransactions(res.data || []);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // ==============================
  // Search + Filter
  // ==============================

  useEffect(() => {
    let data = [...transactions];

    if (filter !== "All") {
      data = data.filter(
        (item) => item.type === filter
      );
    }

    if (search.trim() !== "") {
      const searchText = search.toLowerCase();

      data = data.filter((item) => {
        const title =
          item.title?.toLowerCase() || "";

        const category =
          item.category?.toLowerCase() || "";

        const type =
          item.type?.toLowerCase() || "";

        return (
          title.includes(searchText) ||
          category.includes(searchText) ||
          type.includes(searchText)
        );
      });
    }

    setFilteredTransactions(data);
  }, [transactions, search, filter]);

  // ==============================
  // Statistics
  // ==============================

  const incomeTransactions = transactions.filter(
    (item) => item.type === "Income"
  );

  const expenseTransactions = transactions.filter(
    (item) => item.type === "Expense"
  );

  const billTransactions = transactions.filter(
    (item) => item.type === "Bill"
  );

  const incomeAmount = incomeTransactions.reduce(
    (total, item) =>
      total + Number(item.amount || 0),
    0
  );

  const expenseAmount = expenseTransactions.reduce(
    (total, item) =>
      total + Number(item.amount || 0),
    0
  );

  const billAmount = billTransactions.reduce(
    (total, item) =>
      total + Number(item.amount || 0),
    0
  );

  // ==============================
  // Format Amount
  // ==============================

  const formatAmount = (amount) => {
    return Number(amount || 0).toLocaleString(
      "en-IN"
    );
  };

  // ==============================
  // Loading
  // ==============================

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">

        <div className="text-center">

          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>

          <h2 className="text-xl font-semibold text-slate-700">
            Loading Transactions...
          </h2>

          <p className="text-slate-400 text-sm mt-1">
            Please wait
          </p>

        </div>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">

      {/* ===================================== */}
      {/* Header */}
      {/* ===================================== */}

      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-7 text-white shadow-xl mb-8">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

          <div>

            <div className="flex items-center gap-3 mb-2">

              <div className="bg-white/20 p-3 rounded-xl">
                <FaExchangeAlt className="text-2xl" />
              </div>

              <span className="text-blue-100 font-medium">
                Financial Activity
              </span>

            </div>

            <h1 className="text-3xl md:text-4xl font-bold">
              Transactions
            </h1>

            <p className="text-blue-100 mt-2">
              Track all your income, expenses and bills in one place.
            </p>

          </div>


          <div className="bg-white/10 border border-white/20 rounded-xl px-5 py-4">

            <p className="text-blue-100 text-sm">
              Total Transactions
            </p>

            <p className="text-3xl font-bold">
              {transactions.length}
            </p>

          </div>

        </div>

      </div>


      {/* ===================================== */}
      {/* Summary Cards */}
      {/* ===================================== */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

        {/* Total */}

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 hover:shadow-lg transition">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-sm text-slate-500">
                All Transactions
              </p>

              <h2 className="text-3xl font-bold text-slate-800 mt-1">
                {transactions.length}
              </h2>

            </div>

            <div className="bg-blue-100 text-blue-600 p-4 rounded-xl">
              <FaExchangeAlt />
            </div>

          </div>

        </div>


        {/* Income */}

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 hover:shadow-lg transition">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-sm text-slate-500">
                Income
              </p>

              <h2 className="text-2xl font-bold text-green-600 mt-1">
                ₹ {formatAmount(incomeAmount)}
              </h2>

              <p className="text-xs text-slate-400 mt-1">
                {incomeTransactions.length} records
              </p>

            </div>

            <div className="bg-green-100 text-green-600 p-4 rounded-xl">
              <FaArrowUp />
            </div>

          </div>

        </div>


        {/* Expense */}

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 hover:shadow-lg transition">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-sm text-slate-500">
                Expenses
              </p>

              <h2 className="text-2xl font-bold text-red-600 mt-1">
                ₹ {formatAmount(expenseAmount)}
              </h2>

              <p className="text-xs text-slate-400 mt-1">
                {expenseTransactions.length} records
              </p>

            </div>

            <div className="bg-red-100 text-red-600 p-4 rounded-xl">
              <FaArrowDown />
            </div>

          </div>

        </div>


        {/* Bills */}

        <div className="bg-white rounded-2xl p-5 shadow-sm border border-slate-200 hover:shadow-lg transition">

          <div className="flex justify-between items-center">

            <div>

              <p className="text-sm text-slate-500">
                Bills
              </p>

              <h2 className="text-2xl font-bold text-yellow-600 mt-1">
                ₹ {formatAmount(billAmount)}
              </h2>

              <p className="text-xs text-slate-400 mt-1">
                {billTransactions.length} records
              </p>

            </div>

            <div className="bg-yellow-100 text-yellow-600 p-4 rounded-xl">
              <FaFileInvoiceDollar />
            </div>

          </div>

        </div>

      </div>


      {/* ===================================== */}
      {/* Search & Filter */}
      {/* ===================================== */}

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-8">

        <div className="flex items-center gap-3 mb-5">

          <div className="bg-indigo-100 text-indigo-600 p-3 rounded-xl">
            <FaFilter />
          </div>

          <div>

            <h2 className="text-xl font-bold text-slate-800">
              Find Transactions
            </h2>

            <p className="text-sm text-slate-500">
              Search or filter your financial activity.
            </p>

          </div>

        </div>


        <div className="flex flex-col md:flex-row gap-4">

          {/* Search */}

          <div className="relative flex-1">

            <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

            <input
              type="text"
              placeholder="Search by title, category or type..."
              className="w-full border border-slate-300 rounded-xl px-4 py-3 pl-11 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
            />

          </div>


          {/* Filter */}

          <select
            className="border border-slate-300 rounded-xl px-4 py-3 md:w-48 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={filter}
            onChange={(e) =>
              setFilter(e.target.value)
            }
          >

            <option value="All">
              All Transactions
            </option>

            <option value="Income">
              Income
            </option>

            <option value="Expense">
              Expense
            </option>

            <option value="Bill">
              Bills
            </option>

          </select>

        </div>

      </div>


      {/* ===================================== */}
      {/* Transactions Table */}
      {/* ===================================== */}

      <div className="bg-white shadow-sm rounded-2xl border border-slate-200 overflow-hidden">

        {/* Table Header */}

        <div className="p-6 border-b border-slate-200">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">

            <div>

              <h2 className="text-2xl font-bold text-slate-800">
                Transaction History
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Your complete financial activity.
              </p>

            </div>

            <div className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-lg text-sm font-semibold">
              {filteredTransactions.length} Records
            </div>

          </div>

        </div>


        {/* Table */}

        <div className="overflow-x-auto">

          <table className="w-full min-w-[950px]">

            <thead className="bg-slate-50">

              <tr>

                <th className="p-4 text-left text-sm font-semibold text-slate-600">
                  Date
                </th>

                <th className="p-4 text-left text-sm font-semibold text-slate-600">
                  Type
                </th>

                <th className="p-4 text-left text-sm font-semibold text-slate-600">
                  Title
                </th>

                <th className="p-4 text-left text-sm font-semibold text-slate-600">
                  Category
                </th>

                <th className="p-4 text-left text-sm font-semibold text-slate-600">
                  Amount
                </th>

                <th className="p-4 text-left text-sm font-semibold text-slate-600">
                  Status
                </th>

                <th className="p-4 text-left text-sm font-semibold text-slate-600">
                  Payment Method
                </th>

              </tr>

            </thead>


            <tbody>

              {filteredTransactions.length === 0 ? (

                <tr>

                  <td
                    colSpan="7"
                    className="text-center py-14"
                  >

                    <div className="flex flex-col items-center">

                      <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">

                        <FaExchangeAlt className="text-2xl text-slate-400" />

                      </div>

                      <h3 className="font-semibold text-slate-700">
                        No Transactions Found
                      </h3>

                      <p className="text-sm text-slate-400 mt-1">
                        Try changing your search or filter.
                      </p>

                    </div>

                  </td>

                </tr>

              ) : (

                filteredTransactions.map((item) => (

                  <tr
                    key={`${item.type}-${item.id}`}
                    className="border-t border-slate-100 hover:bg-slate-50 transition"
                  >

                    {/* Date */}

                    <td className="p-4 text-slate-600 whitespace-nowrap">
                      {item.date || "-"}
                    </td>


                    {/* Type */}

                    <td className="p-4">

                      <span
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold ${
                          item.type === "Income"
                            ? "bg-green-100 text-green-700"
                            : item.type === "Expense"
                            ? "bg-red-100 text-red-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >

                        {item.type === "Income" && (
                          <FaArrowUp />
                        )}

                        {item.type === "Expense" && (
                          <FaArrowDown />
                        )}

                        {item.type === "Bill" && (
                          <FaFileInvoiceDollar />
                        )}

                        {item.type}

                      </span>

                    </td>


                    {/* Title */}

                    <td className="p-4">

                      <p className="font-semibold text-slate-800">
                        {item.title || "-"}
                      </p>

                    </td>


                    {/* Category */}

                    <td className="p-4">

                      <span className="bg-slate-100 text-slate-700 px-3 py-1 rounded-lg text-sm">
                        {item.category || "-"}
                      </span>

                    </td>


                    {/* Amount */}

                    <td className="p-4">

                      <span
                        className={`font-bold ${
                          item.type === "Income"
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >

                        {item.type === "Income"
                          ? "+"
                          : "-"}

                        ₹ {formatAmount(item.amount)}

                      </span>

                    </td>


                    {/* Status */}

                    <td className="p-4">

                      {item.status ? (

                        <span
                          className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold ${
                            item.status === "Paid"
                              ? "bg-green-100 text-green-700"
                              : item.status === "Pending"
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >

                          {item.status === "Paid" ? (
                            <FaCheckCircle />
                          ) : (
                            <FaClock />
                          )}

                          {item.status}

                        </span>

                      ) : (

                        <span className="text-slate-400">
                          -
                        </span>

                      )}

                    </td>


                    {/* Payment Method */}

                    <td className="p-4">

                      {item.payment_method ? (

                        <span className="bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full text-xs font-semibold">
                          {item.payment_method}
                        </span>

                      ) : (

                        <span className="text-slate-400">
                          -
                        </span>

                      )}

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
}

export default Transactions;