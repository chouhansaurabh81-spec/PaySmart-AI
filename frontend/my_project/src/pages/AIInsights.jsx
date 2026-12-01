import { useEffect, useState } from "react";
import api from "../services/api";
import Layout from "../components/Layout";

function AIInsights() {
  const [summary, setSummary] = useState(null);
  const [prediction, setPrediction] = useState(null);
  const [anomalies, setAnomalies] = useState(null);
  const [budgets, setBudgets] = useState(null);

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

  if (loading) {
    return (
      <Layout>
        <div className="p-6">Loading AI insights...</div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="p-6 text-red-600">{error}</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="p-6 space-y-6">

        <div>
          <h1 className="text-3xl font-bold">
            AI Financial Insights
          </h1>
          <p className="text-gray-500 mt-2">
            Smart analysis of your financial activities.
          </p>
        </div>

        {/* Financial Summary */}
        <section className="bg-white shadow rounded-xl p-5">
          <h2 className="text-xl font-semibold mb-4">
            Financial Summary
          </h2>

          <pre className="whitespace-pre-wrap text-sm">
            {JSON.stringify(summary, null, 2)}
          </pre>
        </section>

        {/* Expense Prediction */}
        <section className="bg-white shadow rounded-xl p-5">
          <h2 className="text-xl font-semibold mb-3">
            Next Month Expense Prediction
          </h2>

          <p>
            Predicted Month:{" "}
            {prediction?.predicted_month || "Not available"}
          </p>

          <p className="text-2xl font-bold mt-2">
            ₹{prediction?.predicted_expense ?? "N/A"}
          </p>

          {prediction?.message && (
            <p className="text-gray-500 mt-2">
              {prediction.message}
            </p>
          )}
        </section>

        {/* Anomaly Detection */}
        <section className="bg-white shadow rounded-xl p-5">
          <h2 className="text-xl font-semibold mb-3">
            Unusual Expense Detection
          </h2>

          <p>
            Transactions analyzed:{" "}
            {anomalies?.total_transactions_analyzed ?? 0}
          </p>

          <p>
            Unusual expenses found:{" "}
            {anomalies?.anomalies_found ?? 0}
          </p>

          <div className="mt-3 space-y-2">
            {anomalies?.anomalies?.map((item) => (
              <div
                key={item.expense_id}
                className="border rounded-lg p-3"
              >
                <p className="font-semibold">
                  {item.category}
                </p>
                <p>Amount: ₹{item.amount}</p>
                <p className="text-red-600">
                  {item.message}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Budget Recommendations */}
        <section className="bg-white shadow rounded-xl p-5">
          <h2 className="text-xl font-semibold mb-3">
            Smart Budget Recommendations
          </h2>

          <div className="space-y-3">
            {budgets?.recommendations?.map((item) => (
              <div
                key={item.category}
                className="border rounded-lg p-3"
              >
                <h3 className="font-semibold">
                  {item.category}
                </h3>

                <p>
                  Average Expense: ₹
                  {item.average_monthly_expense}
                </p>

                <p className="text-green-600 font-semibold">
                  Suggested Budget: ₹
                  {item.suggested_budget}
                </p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </Layout>
  );
}

export default AIInsights;