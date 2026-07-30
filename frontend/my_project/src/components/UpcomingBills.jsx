function UpcomingBills({ bills = [] }) {
  return (
    <div className="bg-white rounded-2xl shadow-lg p-6">
      <h2 className="text-xl font-bold mb-5">
        Upcoming Bills
      </h2>

      {bills.length === 0 ? (
        <p className="text-gray-500">
          No upcoming bills 🎉
        </p>
      ) : (
        <div className="space-y-4">
          {bills.map((bill) => (
            <div
              key={bill.id}
              className="border rounded-xl p-4 hover:bg-gray-50 transition"
            >
              <div className="flex justify-between">
                <div>
                  <p className="font-semibold">
                    {bill.title}
                  </p>

                  <small className="text-gray-500">
                    {bill.category}
                  </small>
                </div>

                <div className="text-right">
                  <p className="font-bold text-red-600">
                    ₹ {Number(bill.amount).toLocaleString("en-IN")}
                  </p>

                  <small>
                    {new Date(bill.due_date).toLocaleDateString("en-IN")}
                  </small>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default UpcomingBills;