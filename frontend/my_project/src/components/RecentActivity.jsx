function RecentActivity({ incomes = [], expenses = [] }) {
  const activities = [
    ...incomes.map((item) => ({
      ...item,
      type: "Income",
      color: "text-green-600",
    })),
    ...expenses.map((item) => ({
      ...item,
      type: "Expense",
      color: "text-red-600",
    })),
  ]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 8);

  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-xl font-bold mb-5">
        Recent Activity
      </h2>

      {activities.length === 0 ? (
        <p className="text-gray-500">
          No recent activity found.
        </p>
      ) : (
        <div className="space-y-4">
          {activities.map((item, index) => (
            <div
              key={index}
              className="flex justify-between border-b pb-3"
            >
              <div>
                <p className="font-semibold">
                  {item.title}
                </p>

                <p className={`text-sm ${item.color}`}>
                  {item.type}
                </p>
              </div>

              <div className="text-right">
                <p className={item.color}>
                  ₹ {Number(item.amount).toLocaleString("en-IN")}
                </p>

                <small className="text-gray-500">
                  {new Date(item.date).toLocaleDateString("en-IN")}
                </small>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default RecentActivity;