import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaArrowDown,
  FaArrowUp,
  FaWallet,
  FaMoneyBillWave,
  FaExchangeAlt,
  FaReceipt,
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
      <div className="flex justify-center items-center h-screen text-xl font-bold">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <Layout title="Dashboard">
      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

        <DashboardCard
          title="Total Income"
          value={`₹ ${Number(data.total_income).toLocaleString("en-IN")}`}
          icon={<FaArrowUp />}
          bg="bg-green-600"
          text="text-white"
        />

        <DashboardCard
          title="Total Expense"
          value={`₹ ${Number(data.total_expense).toLocaleString("en-IN")}`}
          icon={<FaArrowDown />}
          bg="bg-red-600"
          text="text-white"
        />

        <DashboardCard
          title="Balance"
          value={`₹ ${Number(data.balance).toLocaleString("en-IN")}`}
          icon={<FaWallet />}
          bg="bg-blue-600"
          text="text-white"
        />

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

        <DashboardCard
          title="Paid Bills"
          value={data.paid_bills}
          icon={<FaReceipt />}
          bg="bg-green-600"
          text="text-white"
        />

        <DashboardCard
          title="Pending Bills"
          value={data.pending_bills}
          icon={<FaReceipt />}
          bg="bg-yellow-500"
          text="text-white"
        />

        <DashboardCard
          title="Pending Bill Amount"
          value={`₹ ${Number(data.pending_amount).toLocaleString("en-IN")}`}
          icon={<FaMoneyBillWave />}
          bg="bg-red-600"
          text="text-white"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

        <IncomeExpenseChart
          data={data.monthly_chart || []}
        />

        <ExpensePieChart
          data={data.expense_category || []}
        />

      </div>

      {/* Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">

        <div className="mt-8">
          <MonthlyTrendChart
          data={data.monthly_chart || []}
        />
        </div>

        <div className="mt-8">
          <AIInsights data={data} />
        </div>

        <RecentActivity
          incomes={data.recent_income || []}
          expenses={data.recent_expense || []}
        />

        <UpcomingBills
          bills={data.upcoming_bills || []}
        />

      </div>
    </Layout>
  );
}

export default Dashboard;
