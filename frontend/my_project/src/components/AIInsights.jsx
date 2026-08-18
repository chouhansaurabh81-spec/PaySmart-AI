import {
  FaLightbulb,
  FaArrowTrendUp,
  FaPiggyBank,
  FaFileInvoiceDollar,
  FaTriangleExclamation,
} from "react-icons/fa6";

function AIInsights({ data }) {
  if (!data) return null;

  const income = Number(data.total_income || 0);
  const expense = Number(data.total_expense || 0);
  const balance = Number(data.balance || 0);

  const pendingBills = Number(data.pending_bills || 0);
  const pendingAmount = Number(data.pending_amount || 0);

  const savings = balance;

  const savingsRate =
    income > 0
      ? ((savings / income) * 100).toFixed(1)
      : 0;

  const expenseRate =
    income > 0
      ? ((expense / income) * 100).toFixed(1)
      : 0;

  // =========================
  // Spending Insight
  // =========================

  let spendingMessage = "";

  if (income === 0) {
    spendingMessage =
      "Add some income records to get personalized financial insights.";
  } else if (expenseRate > 80) {
    spendingMessage =
      "Your expenses are very high compared to your income. Try reducing unnecessary spending.";
  } else if (expenseRate > 60) {
    spendingMessage =
      "Your spending is getting high. Keep an eye on discretionary expenses.";
  } else {
    spendingMessage =
      "Your spending is currently under control. Keep maintaining this habit.";
  }

  // =========================
  // Saving Insight
  // =========================

  let savingMessage = "";

  if (savings < 0) {
    savingMessage =
      "You are spending more than your income. Focus on reducing expenses.";
  } else if (savingsRate >= 30) {
    savingMessage =
      "Excellent saving rate. You are maintaining a strong financial position.";
  } else if (savingsRate >= 20) {
    savingMessage =
      "Good saving rate. Try to maintain or gradually increase your savings.";
  } else {
    savingMessage =
      "Your savings rate is low. Consider setting a monthly savings target.";
  }

  // =========================
  // Bill Insight
  // =========================

  let billMessage = "";

  if (pendingBills > 0) {
    billMessage =
      `You have ${pendingBills} pending bill${
        pendingBills > 1 ? "s" : ""
      } worth ₹${pendingAmount.toLocaleString("en-IN")}.`;
  } else {
    billMessage = "Great! You have no pending bills.";
  }

  return (
    <div className="bg-white rounded-xl shadow-md p-6">

      {/* Header */}

      <div className="flex items-center gap-3 mb-6">

        <FaLightbulb className="text-yellow-500 text-2xl" />

        <h2 className="text-xl font-bold">
          AI Financial Insights
        </h2>

      </div>

      <div className="space-y-4">

        {/* Savings */}

        <div className="flex gap-3">

          <FaPiggyBank className="text-green-600 mt-1" />

          <p>
            Current savings:

            <span className="font-bold text-green-600">
              {" "}₹{savings.toLocaleString("en-IN")}
            </span>
          </p>

        </div>

        {/* Savings Rate */}

        <div className="flex gap-3">

          <FaArrowTrendUp className="text-blue-600 mt-1" />

          <p>
            Savings Rate:

            <span className="font-bold text-blue-600">
              {" "}{savingsRate}%
            </span>
          </p>

        </div>

        {/* Expense Rate */}

        <div className="flex gap-3">

          <FaLightbulb className="text-orange-500 mt-1" />

          <p>
            You spent:

            <span className="font-bold text-red-600">
              {" "}{expenseRate}%
            </span>

            {" "}of your income.
          </p>

        </div>

        {/* Spending Insight */}

        <div
          className={`rounded-lg p-4 ${
            expenseRate > 80
              ? "bg-red-100 text-red-700"
              : expenseRate > 60
              ? "bg-yellow-100 text-yellow-700"
              : "bg-green-100 text-green-700"
          }`}
        >
          <div className="flex gap-3">

            <FaTriangleExclamation className="mt-1" />

            <p>
              <span className="font-semibold">
                Spending Insight:
              </span>{" "}
              {spendingMessage}
            </p>

          </div>
        </div>

        {/* Saving Insight */}

        <div className="bg-blue-50 text-blue-700 rounded-lg p-4">

          <div className="flex gap-3">

            <FaPiggyBank className="mt-1" />

            <p>
              <span className="font-semibold">
                Saving Insight:
              </span>{" "}
              {savingMessage}
            </p>

          </div>

        </div>

        {/* Bills */}

        <div
          className={`rounded-lg p-4 ${
            pendingBills > 0
              ? "bg-orange-100 text-orange-700"
              : "bg-green-100 text-green-700"
          }`}
        >

          <div className="flex gap-3">

            <FaFileInvoiceDollar className="mt-1" />

            <p>
              <span className="font-semibold">
                Bill Insight:
              </span>{" "}
              {billMessage}
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AIInsights;