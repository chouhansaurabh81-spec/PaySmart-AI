import { useEffect, useState } from "react";
import api from "../services/api";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
} from "recharts";

import {
  FaChartLine,
  FaArrowUp,
  FaArrowDown,
  FaWallet,
  FaChartPie,
  FaChartBar,
  FaLightbulb,
} from "react-icons/fa";

function Analytics() {
  const [summary, setSummary] = useState({
    total_income: 0,
    total_expense: 0,
    balance: 0,
  });

  const [monthlyData, setMonthlyData] = useState([]);
  const [categoryData, setCategoryData] = useState([]);

  const [loading, setLoading] = useState(true);

  // =====================================
  // Load Analytics
  // =====================================

  useEffect(() => {
    async function loadAnalytics() {
      try {
        await Promise.all([
          fetchSummary(),
          fetchMonthlyData(),
          fetchCategoryData(),
        ]);
      } finally {
        setLoading(false);
      }
    }

    loadAnalytics();
  }, []);

  // =====================================
  // Summary
  // =====================================

  async function fetchSummary() {
    try {
      const response = await api.get(
        "/analytics/summary"
      );

      setSummary(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  // =====================================
  // Monthly Data
  // =====================================

  async function fetchMonthlyData() {
    try {
      const [incomeRes, expenseRes] =
        await Promise.all([
          api.get("/analytics/monthly-income"),
          api.get("/analytics/monthly-expense"),
        ]);

      const incomeMap = {};

      incomeRes.data.forEach((item) => {
        incomeMap[item.month] =
          Number(item.total_income || 0);
      });

      const expenseMap = {};

      expenseRes.data.forEach((item) => {
        expenseMap[item.month] =
          Number(item.total_expense || 0);
      });

      const months = [
        ...new Set([
          ...Object.keys(incomeMap),
          ...Object.keys(expenseMap),
        ]),
      ].sort();

      const chartData = months.map((month) => ({
        month,
        income: incomeMap[month] || 0,
        expense: expenseMap[month] || 0,
      }));

      setMonthlyData(chartData);
    } catch (error) {
      console.log(error);
    }
  }

  // =====================================
  // Category Data
  // =====================================

  async function fetchCategoryData() {
    try {
      const response = await api.get(
        "/analytics/category-expense"
      );

      setCategoryData(response.data || []);
    } catch (error) {
      console.log(error);
    }
  }

  // =====================================
  // Helpers
  // =====================================

  const formatAmount = (amount) => {
    return Number(amount || 0).toLocaleString(
      "en-IN"
    );
  };

  const COLORS = [
    "#6366F1",
    "#10B981",
    "#F59E0B",
    "#EF4444",
    "#8B5CF6",
    "#06B6D4",
    "#F97316",
    "#EC4899",
  ];

  const savingsRate =
    Number(summary.total_income) > 0
      ? (
          (Number(summary.balance) /
            Number(summary.total_income)) *
          100
        ).toFixed(1)
      : 0;

  // =====================================
  // Loading
  // =====================================

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">

        <div className="text-center">

          <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>

          <h2 className="text-xl font-semibold text-slate-700">
            Loading Analytics...
          </h2>

          <p className="text-sm text-slate-400 mt-1">
            Preparing your financial insights
          </p>

        </div>

      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">

      {/* =====================================
          Header
      ===================================== */}

      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 rounded-2xl p-7 text-white shadow-xl mb-8">

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

          <div>

            <div className="flex items-center gap-3 mb-2">

              <div className="bg-white/20 p-3 rounded-xl">
                <FaChartLine className="text-2xl" />
              </div>

              <span className="text-indigo-100 font-medium">
                Financial Analytics
              </span>

            </div>

            <h1 className="text-3xl md:text-4xl font-bold">
              Analytics Dashboard
            </h1>

            <p className="text-indigo-100 mt-2">
              Understand your income, expenses and financial growth.
            </p>

          </div>

          <div className="bg-white/10 border border-white/20 rounded-xl px-5 py-4">

            <p className="text-indigo-100 text-sm">
              Savings Rate
            </p>

            <p className="text-3xl font-bold">
              {savingsRate}%
            </p>

          </div>

        </div>

      </div>


      {/* =====================================
          Summary Cards
      ===================================== */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

        {/* Income */}

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-lg transition">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-slate-500">
                Total Income
              </p>

              <h2 className="text-3xl font-bold text-green-600 mt-2">
                ₹ {formatAmount(summary.total_income)}
              </h2>

              <p className="text-xs text-slate-400 mt-2">
                Money earned
              </p>

            </div>

            <div className="bg-green-100 text-green-600 p-4 rounded-xl">
              <FaArrowUp className="text-xl" />
            </div>

          </div>

        </div>


        {/* Expense */}

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-lg transition">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-slate-500">
                Total Expense
              </p>

              <h2 className="text-3xl font-bold text-red-600 mt-2">
                ₹ {formatAmount(summary.total_expense)}
              </h2>

              <p className="text-xs text-slate-400 mt-2">
                Money spent
              </p>

            </div>

            <div className="bg-red-100 text-red-600 p-4 rounded-xl">
              <FaArrowDown className="text-xl" />
            </div>

          </div>

        </div>


        {/* Balance */}

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-lg transition">

          <div className="flex items-center justify-between">

            <div>

              <p className="text-sm text-slate-500">
                Current Balance
              </p>

              <h2
                className={`text-3xl font-bold mt-2 ${
                  Number(summary.balance) >= 0
                    ? "text-blue-600"
                    : "text-red-600"
                }`}
              >
                ₹ {formatAmount(summary.balance)}
              </h2>

              <p className="text-xs text-slate-400 mt-2">
                Income minus expenses
              </p>

            </div>

            <div className="bg-blue-100 text-blue-600 p-4 rounded-xl">
              <FaWallet className="text-xl" />
            </div>

          </div>

        </div>

      </div>


      {/* =====================================
          Financial Insight
      ===================================== */}

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-8">

        <div className="flex items-center gap-3">

          <div className="bg-yellow-100 text-yellow-600 p-3 rounded-xl">
            <FaLightbulb />
          </div>

          <div>

            <h2 className="text-xl font-bold text-slate-800">
              Financial Overview
            </h2>

            <p className="text-sm text-slate-500">
              Your current financial position
            </p>

          </div>

        </div>


        <div className="mt-5 bg-slate-50 rounded-xl p-5">

          {Number(summary.balance) > 0 ? (

            <p className="text-slate-600">

              You currently have a positive balance of{" "}

              <span className="font-bold text-blue-600">
                ₹ {formatAmount(summary.balance)}
              </span>

              . Keep maintaining a healthy gap between income and expenses.

            </p>

          ) : Number(summary.balance) === 0 ? (

            <p className="text-slate-600">
              Your income and expenses are currently balanced.
              Try saving a portion of your future income.
            </p>

          ) : (

            <p className="text-slate-600">
              Your expenses are higher than your income.
              Consider reviewing your spending categories.
            </p>

          )}

        </div>

      </div>


      {/* =====================================
          Income vs Expense
      ===================================== */}

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-8">

        <div className="flex items-center gap-3 mb-6">

          <div className="bg-indigo-100 text-indigo-600 p-3 rounded-xl">
            <FaChartBar />
          </div>

          <div>

            <h2 className="text-2xl font-bold text-slate-800">
              Income vs Expense
            </h2>

            <p className="text-sm text-slate-500">
              Monthly comparison of money earned and spent
            </p>

          </div>

        </div>


        <ResponsiveContainer
          width="100%"
          height={380}
        >

          <BarChart
            data={monthlyData}
            barCategoryGap={20}
          >

            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
            />

            <Tooltip
              formatter={(value) =>
                `₹ ${formatAmount(value)}`
              }
              contentStyle={{
                borderRadius: "12px",
                border: "none",
                boxShadow:
                  "0 8px 25px rgba(0,0,0,0.12)",
              }}
            />

            <Legend />

            <Bar
              dataKey="income"
              name="Income"
              fill="#10B981"
              radius={[6, 6, 0, 0]}
              animationDuration={1000}
            />

            <Bar
              dataKey="expense"
              name="Expense"
              fill="#EF4444"
              radius={[6, 6, 0, 0]}
              animationDuration={1000}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>


      {/* =====================================
          Category + Trend
      ===================================== */}

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">


        {/* ===================================
            Expense Category
        =================================== */}

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">

          <div className="flex items-center gap-3 mb-6">

            <div className="bg-purple-100 text-purple-600 p-3 rounded-xl">
              <FaChartPie />
            </div>

            <div>

              <h2 className="text-2xl font-bold text-slate-800">
                Expense by Category
              </h2>

              <p className="text-sm text-slate-500">
                Where your money is being spent
              </p>

            </div>

          </div>


          {categoryData.length === 0 ? (

            <div className="h-[350px] flex items-center justify-center">

              <p className="text-slate-400">
                No expense category data available.
              </p>

            </div>

          ) : (

            <ResponsiveContainer
              width="100%"
              height={350}
            >

              <PieChart>

                <Pie
                  data={categoryData}
                  dataKey="total"
                  nameKey="category"
                  outerRadius={115}
                  innerRadius={55}
                  paddingAngle={3}
                  label={({ category, percent }) =>
                    `${category} ${(percent * 100).toFixed(0)}%`
                  }
                >

                  {categoryData.map(
                    (entry, index) => (

                      <Cell
                        key={`cell-${index}`}
                        fill={
                          COLORS[
                            index %
                              COLORS.length
                          ]
                        }
                      />

                    )
                  )}

                </Pie>

                <Tooltip
                  formatter={(value) =>
                    `₹ ${formatAmount(value)}`
                  }
                  contentStyle={{
                    borderRadius: "12px",
                    border: "none",
                    boxShadow:
                      "0 8px 25px rgba(0,0,0,0.12)",
                  }}
                />

                <Legend />

              </PieChart>

            </ResponsiveContainer>

          )}

        </div>


        {/* ===================================
            Monthly Trend
        =================================== */}

        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">

          <div className="flex items-center gap-3 mb-6">

            <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
              <FaChartLine />
            </div>

            <div>

              <h2 className="text-2xl font-bold text-slate-800">
                Monthly Trend
              </h2>

              <p className="text-sm text-slate-500">
                Track your financial movement over time
              </p>

            </div>

          </div>


          <ResponsiveContainer
            width="100%"
            height={350}
          >

            <LineChart data={monthlyData}>

              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                axisLine={false}
                tickLine={false}
              />

              <Tooltip
                formatter={(value) =>
                  `₹ ${formatAmount(value)}`
                }
                contentStyle={{
                  borderRadius: "12px",
                  border: "none",
                  boxShadow:
                    "0 8px 25px rgba(0,0,0,0.12)",
                }}
              />

              <Legend />

              <Line
                type="monotone"
                dataKey="income"
                name="Income"
                stroke="#10B981"
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 7 }}
                animationDuration={1000}
              />

              <Line
                type="monotone"
                dataKey="expense"
                name="Expense"
                stroke="#EF4444"
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 7 }}
                animationDuration={1000}
              />

            </LineChart>

          </ResponsiveContainer>

        </div>

      </div>

    </div>
  );
}

export default Analytics;