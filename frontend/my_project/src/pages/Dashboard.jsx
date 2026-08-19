import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import {
  FaArrowDown,
  FaArrowUp,
  FaWallet,
  FaMoneyBillWave,
  FaExchangeAlt,
  FaReceipt,
  FaChartLine,
  FaCheckCircle,
  FaClock,
} from "react-icons/fa";

import api from "../services/api";

import Layout from "../components/Layout";
import DashboardCard from "../components/DashboardCard";
import RecentActivity from "../components/RecentActivity";
import UpcomingBills from "../components/UpcomingBills";
import IncomeExpenseChart from "../components/IncomeExpenseChart";
import ExpensePieChart from "../components/ExpensePieChart";
import MonthlyTrendChart from "../components/MonthlyTrendChart";
import AIInsights from "../components/AIInsights";

function Dashboard() {
  const navigate = useNavigate();

  const [data, setData] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login");
      return;
    }

    fetchDashboard();
  }, [navigate]);

  const fetchDashboard = async () => {
    try {
      const response = await api.get("/dashboard");
      setData(response.data);
    } catch (err) {
      console.error(err);
    }
  };

  if (!data) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="w-14 h-14 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>

          <h2 className="text-xl font-semibold text-slate-700">
            Loading Dashboard...
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Preparing your financial overview
          </p>
        </div>
      </div>
    );
  }

  const totalIncome = Number(data.total_income || 0);
  const totalExpense = Number(data.total_expense || 0);
  const balance = Number(data.balance || 0);
  const pendingAmount = Number(data.pending_amount || 0);

  const savingsRate =
    totalIncome > 0
      ? ((balance / totalIncome) * 100).toFixed(1)
      : 0;

  return (
    <Layout title="Dashboard">

      {/* =====================================================
          Welcome Section
      ===================================================== */}

      <div className="mb-8">

        <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-blue-700 rounded-2xl p-7 text-white shadow-xl">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

            <div>

              <p className="text-blue-200 text-sm font-medium mb-2">
                Financial Overview
              </p>

              <h1 className="text-3xl md:text-4xl font-bold">
                Welcome back 👋
              </h1>

              <p className="text-blue-100 mt-2">
                Keep track of your income, expenses and bills in one place.
              </p>

            </div>

            <div className="bg-white/10 backdrop-blur-sm rounded-xl px-5 py-4 border border-white/10">

              <div className="flex items-center gap-3">

                <div className="bg-white/15 p-3 rounded-lg">
                  <FaChartLine className="text-xl" />
                </div>

                <div>
                  <p className="text-xs text-blue-200">
                    Savings Rate
                  </p>

                  <p className="text-2xl font-bold">
                    {savingsRate}%
                  </p>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>


      {/* =====================================================
          Main Financial Cards
      ===================================================== */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

        <DashboardCard
          title="Total Income"
          value={`₹ ${totalIncome.toLocaleString("en-IN")}`}
          icon={<FaArrowUp />}
          bg="bg-gradient-to-br from-emerald-500 to-green-700"
          text="text-white"
        />

        <DashboardCard
          title="Total Expense"
          value={`₹ ${totalExpense.toLocaleString("en-IN")}`}
          icon={<FaArrowDown />}
          bg="bg-gradient-to-br from-rose-500 to-red-700"
          text="text-white"
        />

        <DashboardCard
          title="Available Balance"
          value={`₹ ${balance.toLocaleString("en-IN")}`}
          icon={<FaWallet />}
          bg="bg-gradient-to-br from-blue-500 to-indigo-700"
          text="text-white"
        />

      </div>


      {/* =====================================================
          Records Overview
      ===================================================== */}

      <div className="mt-6">

        <div className="flex items-center justify-between mb-4">

          <div>
            <h2 className="text-xl font-bold text-slate-800">
              Activity Overview
            </h2>

            <p className="text-sm text-slate-500">
              Your financial records at a glance
            </p>
          </div>

        </div>


        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          <DashboardCard
            title="Income Records"
            value={data.income_count}
            icon={<FaMoneyBillWave />}
          />

          <DashboardCard
            title="Expense Records"
            value={data.expense_count}
            icon={<FaReceipt />}
          />

          <DashboardCard
            title="Transactions"
            value={data.total_transactions}
            icon={<FaExchangeAlt />}
          />

          <DashboardCard
            title="Total Bills"
            value={data.bill_count}
            icon={<FaReceipt />}
          />

        </div>

      </div>


      {/* =====================================================
          Bills Overview
      ===================================================== */}

      <div className="mt-6">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">

          <DashboardCard
            title="Paid Bills"
            value={data.paid_bills}
            icon={<FaCheckCircle />}
            bg="bg-gradient-to-br from-green-500 to-emerald-700"
            text="text-white"
          />

          <DashboardCard
            title="Pending Bills"
            value={data.pending_bills}
            icon={<FaClock />}
            bg="bg-gradient-to-br from-amber-400 to-orange-600"
            text="text-white"
          />

          <DashboardCard
            title="Pending Amount"
            value={`₹ ${pendingAmount.toLocaleString("en-IN")}`}
            icon={<FaMoneyBillWave />}
            bg="bg-gradient-to-br from-red-500 to-rose-700"
            text="text-white"
          />

        </div>

      </div>


      {/* =====================================================
          Charts
      ===================================================== */}

      <div className="mt-8">

        <div className="mb-5">

          <h2 className="text-2xl font-bold text-slate-800">
            Financial Analytics
          </h2>

          <p className="text-sm text-slate-500 mt-1">
            Understand your income and spending patterns
          </p>

        </div>


        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-2 hover:shadow-md transition">

            <IncomeExpenseChart
              data={data.monthly_chart || []}
            />

          </div>


          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-2 hover:shadow-md transition">

            <ExpensePieChart
              data={data.expense_category || []}
            />

          </div>

        </div>

      </div>


      {/* =====================================================
          Monthly Trend + AI Insights
      ===================================================== */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-2 hover:shadow-md transition">

          <MonthlyTrendChart
            data={data.monthly_chart || []}
          />

        </div>


        <div className="hover:shadow-md transition">

          <AIInsights data={data} />

        </div>

      </div>


      {/* =====================================================
          Recent Activity + Upcoming Bills
      ===================================================== */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mt-8">

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition">

          <RecentActivity
            incomes={data.recent_income || []}
            expenses={data.recent_expense || []}
          />

        </div>


        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition">

          <UpcomingBills
            bills={data.upcoming_bills || []}
          />

        </div>

      </div>


      {/* =====================================================
          Bottom Summary
      ===================================================== */}

      <div className="mt-8 mb-4">

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

            <div>

              <h2 className="text-lg font-bold text-slate-800">
                Financial Health
              </h2>

              <p className="text-sm text-slate-500 mt-1">
                Your current income-to-expense overview
              </p>

            </div>


            <div className="flex items-center gap-8">

              <div>

                <p className="text-xs text-slate-500">
                  Income
                </p>

                <p className="font-bold text-green-600">
                  ₹ {totalIncome.toLocaleString("en-IN")}
                </p>

              </div>


              <div>

                <p className="text-xs text-slate-500">
                  Expenses
                </p>

                <p className="font-bold text-red-600">
                  ₹ {totalExpense.toLocaleString("en-IN")}
                </p>

              </div>


              <div>

                <p className="text-xs text-slate-500">
                  Balance
                </p>

                <p
                  className={`font-bold ${
                    balance >= 0
                      ? "text-blue-600"
                      : "text-red-600"
                  }`}
                >
                  ₹ {balance.toLocaleString("en-IN")}
                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </Layout>
  );
}

export default Dashboard;