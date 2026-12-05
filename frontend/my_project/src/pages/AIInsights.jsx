import { useEffect, useState } from "react";
import api from "../services/api";
import Layout from "../components/Layout";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";

function AIInsights() {
  const [summary, setSummary] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [anomalies, setAnomalies] = useState(null);
  const [budgets, setBudgets] = useState(null);
  const [personalizedInsight, setPersonalizedInsight] = useState("");
  const [insightError, setInsightError] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchAIInsights = async () => {
      try {
        setLoading(true);
        setError("");

        const [
          summaryRes,
          predictionRes,
          anomalyRes,
          budgetRes
        ] = await Promise.all([
          api.get("/ai/financial-summary"),
          api.get("/ai/predict-expense"),
          api.get("/ai/detect-anomalies"),
          api.get("/ai/budget-recommendations")
        ]);

        setSummary(summaryRes.data.data);
        setPrediction(predictionRes.data.data);
        setAnomalies(anomalyRes.data.data);
        setBudgets(budgetRes.data.data);

        try {
          const insightRes = await api.post("/ai/chat", {
            message: "Give me personalized financial insights"
          });

          setPersonalizedInsight(insightRes.data.answer);
        } catch {
          setInsightError("Unable to generate personalized insights.");
        }
      } catch (err) {
        setError(
          err.response?.data?.detail ||
          "Unable to load AI insights."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAIInsights();
  }, []);

  const health = summary?.financial_health;
  const score = Number(health?.score ?? 0);
  const safeScore = Math.min(Math.max(score, 0), 100);

  const formatCurrency = (amount) => {
    if (amount == null || Number.isNaN(Number(amount))) {
      return "₹0";
    }

    return `₹${Number(amount).toLocaleString("en-IN", {
      maximumFractionDigits: 2
    })}`;
  };

  const getHealthColor = () => {
    if (score >= 80) return "text-green-600";
    if (score >= 60) return "text-blue-600";
    if (score >= 40) return "text-yellow-600";
    return "text-red-600";
  };

  if (loading) {
    return (
      <Layout>
        <div className="flex min-h-[60vh] items-center justify-center">
          <div className="text-center">
            <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-blue-600" />
            <p className="font-medium text-gray-600">
              Analyzing your financial data...
            </p>
          </div>
        </div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="m-6 rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
          {error}
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-7 bg-gray-50 p-4 sm:p-6 lg:p-8">

        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-blue-600">
            Personal Finance Dashboard
          </p>

          <h1 className="mt-2 text-3xl font-bold text-gray-900">
            AI Financial Insights
          </h1>

          <p className="mt-2 text-gray-500">
            Understand your spending habits and make smarter financial decisions.
          </p>
        </div>

        <section className="grid gap-5 lg:grid-cols-3">

          <div className="rounded-2xl bg-white p-6 shadow-sm lg:col-span-2">

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-lg font-semibold text-gray-800">
                  Financial Health Score
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  An overview of your financial health
                </p>
              </div>

              <span className={`rounded-full bg-gray-100 px-4 py-2 text-sm font-semibold ${getHealthColor()}`}>
                {health?.status || "Not available"}
              </span>
            </div>

            <div className="mt-7 flex items-center gap-6">

              <div className="shrink-0">
                <p className={`text-5xl font-bold ${getHealthColor()}`}>
                  {health?.score ?? "N/A"}
                </p>

                <p className="mt-1 text-sm text-gray-400">
                  Out of 100
                </p>
              </div>

              <div className="flex-1">
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium text-gray-600">
                    Health Score
                  </span>

                  <span className="font-semibold text-gray-800">
                    {health?.score != null ? `${safeScore}%` : "N/A"}
                  </span>
                </div>

                <div className="h-3 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-blue-600 transition-all duration-700"
                    style={{ width: `${safeScore}%` }}
                  />
                </div>
              </div>

            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">

              <div className="rounded-xl bg-green-50 p-4">
                <p className="text-sm text-green-700">
                  Savings Ratio
                </p>

                <p className="mt-2 text-2xl font-bold text-green-800">
                  {health?.savings_ratio ?? "N/A"}%
                </p>
              </div>

              <div className="rounded-xl bg-orange-50 p-4">
                <p className="text-sm text-orange-700">
                  Expense Ratio
                </p>

                <p className="mt-2 text-2xl font-bold text-orange-800">
                  {health?.expense_ratio ?? "N/A"}%
                </p>
              </div>

            </div>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white shadow-sm">

            <p className="text-sm font-medium text-blue-100">
              Expense Prediction
            </p>

            {prediction?.predicted_expense != null ? (
              <>
                <h2 className="mt-3 text-2xl font-bold">
                  {prediction.predicted_month || "Next Month"}
                </h2>

                <p className="mt-5 text-3xl font-bold">
                  {formatCurrency(prediction.predicted_expense)}
                </p>

                <p className="mt-3 text-sm leading-6 text-blue-100">
                  {prediction.message || "Your predicted monthly expense."}
                </p>
              </>
            ) : (
              <>
                <h2 className="mt-4 text-xl font-bold">
                  Prediction Locked
                </h2>

                <p className="mt-3 text-sm leading-6 text-blue-100">
                  {prediction?.message ||
                    "Add at least 3 months of expense history to unlock predictions."}
                </p>

                <div className="mt-5 rounded-xl bg-white/15 p-4">
                  <p className="text-sm text-blue-100">
                    Available Months
                  </p>

                  <p className="mt-1 text-2xl font-bold">
                    {prediction?.available_months ?? 0}/3
                  </p>
                </div>
              </>
            )}

          </div>

        </section>

        <section className="rounded-2xl bg-white p-6 shadow-sm">

          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900">
              Monthly Expense History
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Track your monthly spending patterns
            </p>
          </div>

          {prediction?.historical_expenses?.length > 0 ? (
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={prediction.historical_expenses}
                  margin={{
                    top: 10,
                    right: 20,
                    left: 10,
                    bottom: 10
                  }}
                >
                  <CartesianGrid strokeDasharray="3 3" />

                  <XAxis
                    dataKey="month"
                    tick={{ fontSize: 12 }}
                  />

                  <YAxis
                    tickFormatter={(value) => `₹${value}`}
                    tick={{ fontSize: 12 }}
                  />

                  <Tooltip
                    formatter={(value) => [
                      formatCurrency(value),
                      "Expense"
                    ]}
                  />

                  <Line
                    type="monotone"
                    dataKey="expense"
                    stroke="#2563eb"
                    strokeWidth={3}
                    dot={{ r: 5 }}
                    activeDot={{ r: 7 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          ) : (
            <div className="rounded-xl bg-gray-50 p-8 text-center">
              <p className="font-medium text-gray-700">
                No expense history available.
              </p>

              <p className="mt-2 text-sm text-gray-500">
                Add expense records to view your monthly spending chart.
              </p>
            </div>
          )}

        </section>

        <section className="rounded-2xl bg-white p-6 shadow-sm">

          <div className="mb-4">
            <h2 className="text-xl font-bold text-gray-900">
              Personalized Financial Insights
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Recommendations based on your recorded financial activity
            </p>
          </div>

          {personalizedInsight ? (
            <div className="rounded-xl border border-blue-100 bg-blue-50 p-5">
              <p className="whitespace-pre-wrap leading-7 text-gray-700">
                {personalizedInsight}
              </p>
            </div>
          ) : (
            <p className="rounded-xl bg-gray-50 p-4 text-gray-500">
              {insightError || "No insights available."}
            </p>
          )}

        </section>

        <section className="rounded-2xl bg-white p-6 shadow-sm">

          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-gray-900">
                Unusual Expense Detection
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Transactions flagged by the anomaly detection logic
              </p>
            </div>

            <span className="rounded-full bg-red-50 px-3 py-1 text-sm font-semibold text-red-600">
              {anomalies?.anomalies_found ?? 0} Alerts
            </span>
          </div>

          <p className="mb-4 text-sm text-gray-500">
            Transactions analyzed: {anomalies?.total_transactions_analyzed ?? 0}
          </p>

          {anomalies?.anomalies?.length > 0 ? (
            <div className="space-y-3">

              {anomalies.anomalies.map((item) => (
                <div
                  key={item.expense_id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-red-100 bg-red-50 p-4"
                >
                  <div>
                    <p className="font-semibold text-gray-800">
                      {item.category}
                    </p>

                    <p className="mt-1 text-sm text-gray-500">
                      {item.date}
                    </p>

                    <p className="mt-1 text-sm text-red-600">
                      {item.message}
                    </p>
                  </div>

                  <p className="text-lg font-bold text-red-700">
                    {formatCurrency(item.amount)}
                  </p>
                </div>
              ))}

            </div>
          ) : (
            <div className="rounded-xl bg-green-50 p-5 text-green-700">
              No unusual expenses detected in the analyzed transactions.
            </div>
          )}

        </section>

        <section className="rounded-2xl bg-white p-6 shadow-sm">

          <div className="mb-5">
            <h2 className="text-xl font-bold text-gray-900">
              Smart Budget Recommendations
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              Suggested budgets based on your expense history
            </p>
          </div>

          {budgets?.recommendations?.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">

              {budgets.recommendations.map((item) => (
                <div
                  key={item.category}
                  className="rounded-xl border border-gray-100 bg-gray-50 p-5"
                >
                  <p className="font-semibold text-gray-800">
                    {item.category}
                  </p>

                  <p className="mt-4 text-sm text-gray-500">
                    Average Monthly Expense
                  </p>

                  <p className="mt-1 text-xl font-bold text-gray-800">
                    {formatCurrency(item.average_monthly_expense)}
                  </p>

                  <div className="mt-4 rounded-lg bg-green-50 p-3">
                    <p className="text-xs font-medium text-green-700">
                      Suggested Budget
                    </p>

                    <p className="mt-1 text-lg font-bold text-green-700">
                      {formatCurrency(item.suggested_budget)}
                    </p>
                  </div>

                </div>
              ))}

            </div>
          ) : (
            <p className="rounded-xl bg-gray-50 p-5 text-gray-500">
              No budget recommendations available yet.
            </p>
          )}

        </section>

      </div>
    </Layout>
  );
}

export default AIInsights;