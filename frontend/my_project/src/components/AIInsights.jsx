import {
  FaLightbulb,
  FaArrowTrendUp,
  FaPiggyBank,
} from "react-icons/fa6";

function AIInsights({ data }) {
  if (!data) return null;

  const income = Number(data.total_income || 0);
  const expense = Number(data.total_expense || 0);

  const savings = income - expense;

  const savingsRate =
    income > 0
      ? ((savings / income) * 100).toFixed(1)
      : 0;

  const expenseRate =
    income > 0
      ? ((expense / income) * 100).toFixed(1)
      : 0;

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      <div className="flex items-center gap-3 mb-5">
        <FaLightbulb className="text-yellow-500 text-2xl" />
        <h2 className="text-xl font-bold">
          AI Financial Insights
        </h2>
      </div>

      <div className="space-y-4">

        <div className="flex gap-3">
          <FaPiggyBank className="text-green-600 mt-1" />

          <p>
            You have saved
            <span className="font-bold text-green-600">
              {" "}₹{savings.toLocaleString("en-IN")}
            </span>
            {" "}this year.
          </p>
        </div>

        <div className="flex gap-3">
          <FaArrowTrendUp className="text-blue-600 mt-1" />

          <p>
            Savings Rate :
            <span className="font-bold text-blue-600">
              {" "}{savingsRate}%
            </span>
          </p>
        </div>

        <div className="flex gap-3">
          <FaLightbulb className="text-orange-500 mt-1" />

          <p>
            You spent
            <span className="font-bold text-red-600">
              {" "}{expenseRate}%
            </span>
            {" "}of your income.
          </p>
        </div>

        {expenseRate > 70 && (
          <div className="bg-red-100 text-red-700 rounded-lg p-3">
            ⚠️ High spending detected. Try reducing expenses.
          </div>
        )}

        {expenseRate <= 70 && (
          <div className="bg-green-100 text-green-700 rounded-lg p-3">
            ✅ Great! Your spending is under control.
          </div>
        )}

      </div>
    </div>
  );
}

export default AIInsights;