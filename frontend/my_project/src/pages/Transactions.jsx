import { useEffect, useState } from "react";
import api from "../services/api";

function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetchTransactions();
  }, []);

  useEffect(() => {
    let data = [...transactions];

    if (filter !== "All") {
      data = data.filter((item) => item.type === filter);
    }

    if (search.trim() !== "") {
      data = data.filter(
        (item) =>
          item.title.toLowerCase().includes(search.toLowerCase()) ||
          item.category.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFilteredTransactions(data);
  }, [transactions, search, filter]);

  const fetchTransactions = async () => {
    try {
      const res = await api.get("/transactions");
      setTransactions(res.data);
      setFilteredTransactions(res.data);
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <h2 className="text-center text-2xl mt-20">
        Loading Transactions...
      </h2>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-8">

      <h1 className="text-4xl font-bold mb-8">
        Transactions
      </h1>

      <div className="flex flex-col md:flex-row gap-4 mb-6">

        <input
          type="text"
          placeholder="Search..."
          className="border rounded-lg px-4 py-2 flex-1"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="border rounded-lg px-4 py-2"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option>All</option>
          <option>Income</option>
          <option>Expense</option>
          <option>Bill</option>
        </select>

      </div>

      <div className="bg-white shadow rounded-xl overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">

            <tr>

              <th className="p-4 text-left">Date</th>

              <th className="p-4 text-left">Type</th>

              <th className="p-4 text-left">Title</th>

              <th className="p-4 text-left">Category</th>

              <th className="p-4 text-left">Amount</th>

              <th className="p-4 text-left">Status</th>

              <th className="p-4 text-left">Payment Method</th>

            </tr>

          </thead>

          <tbody>

            {filteredTransactions.length === 0 ? (

              <tr>
                <td
                  colSpan="7"
                  className="text-center py-8"
                >
                  No Transactions Found
                </td>
              </tr>

            ) : (

              filteredTransactions.map((item) => (

                <tr
                  key={`${item.type}-${item.id}`}
                  className="border-t hover:bg-gray-50"
                >
                  <td className="p-4">
                    {item.date}
                  </td>

                  <td className="p-4">

                    <span
                      className={`px-3 py-1 rounded-full text-white text-sm
                        ${
                          item.type === "Income"
                            ? "bg-green-500"
                            : item.type === "Expense"
                            ? "bg-red-500"
                            : "bg-yellow-500"
                        }`}
                    >
                      {item.type}
                    </span>

                  </td>

                  <td className="p-4">
                    {item.title}
                  </td>

                  <td className="p-4">
                    {item.category}
                  </td>

                  <td className="p-4 font-semibold">
                    ₹{item.amount}
                  </td>

                  <td className="p-4">
                    {item.status ? (
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          item.status === "Paid"
                            ? "bg-green-100 text-green-700"
                            : item.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-gray-100 text-gray-600"
                          }`}
                      >
                        {item.status}
                      </span>
                    ) : (
                     "-"
                    )}
                  </td>

                  <td className="p-4">
                    {item.payment_method ? (
                      <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm">
                        {item.payment_method}
                      </span>
                    ) : (
                     "-"
                    )}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Transactions;