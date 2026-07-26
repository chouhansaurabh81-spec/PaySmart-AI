import { useEffect, useState } from "react";
import api from "../services/api";
import AddBillModal from "../components/bills/AddBillModal";
import EditBillModal from "../components/bills/EditBillModal";

function Bill() {
  const [stats, setStats] = useState({
    total_bills: 0,
    paid_bills: 0,
    pending_bills: 0,
    pending_amount: 0,
  });

  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedBill, setSelectedBill] = useState(null);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchBillStats();
    fetchBills();
  }, []);

  const fetchBillStats = async () => {
    try {
      const response = await api.get("/bill/stats");
      setStats(response.data);
    } catch (error) {
      console.error("Error fetching bill stats:", error);
    }
  };

  const fetchBills = async () => {
    try {
      setLoading(true);

      const response = await api.get("/bill");
      setBills(response.data);
    } catch (error) {
      console.error("Error fetching bills:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteBill = async (id) => {
  const confirmDelete = window.confirm(
    "Are you sure you want to delete this bill?"
  );

  if (!confirmDelete) return;

  try {
    await api.delete(`/bill/${id}`);

    fetchBills();
    fetchBillStats();

    alert("Bill deleted successfully.");
  } catch (error) {
    console.error(error);
    alert("Unable to delete bill.");
  }
};

const payBill = async (id) => {
  try {
    await api.patch(`/bill/${id}/pay`, null, {
      params: {
        payment_method: "Cash",
      },
    });

    fetchBills();
    fetchBillStats();

    alert("Bill paid successfully.");
  } catch (error) {
    console.error(error);
    alert("Unable to pay bill.");
  }
};

const filteredBills = bills.filter((bill) =>
  bill.title.toLowerCase().includes(search.toLowerCase()) ||
  bill.category.toLowerCase().includes(search.toLowerCase())
);

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Bill Management
        </h1>

        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg"
        >
          + Add Bill
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-gray-500 text-lg">Total Bills</h2>
          <p className="text-4xl font-bold mt-4">
            {stats.total_bills}
          </p>
        </div>

        <div className="bg-green-100 rounded-xl shadow-lg p-6">
          <h2 className="text-gray-600 text-lg">Paid Bills</h2>
          <p className="text-4xl font-bold text-green-700 mt-4">
            {stats.paid_bills}
          </p>
        </div>

        <div className="bg-yellow-100 rounded-xl shadow-lg p-6">
          <h2 className="text-gray-600 text-lg">Pending Bills</h2>
          <p className="text-4xl font-bold text-yellow-700 mt-4">
            {stats.pending_bills}
          </p>
        </div>

        <div className="bg-red-100 rounded-xl shadow-lg p-6">
          <h2 className="text-gray-600 text-lg">Pending Amount</h2>
          <p className="text-4xl font-bold text-red-700 mt-4">
            ₹ {stats.pending_amount}
          </p>
        </div>
      </div>

      {/* Bills Table */}
      <div className="bg-white rounded-xl shadow-lg mt-10 p-6">
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-2xl font-bold">Bills</h2>

          <input
            type="text"
            placeholder="Search Bill..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-lg px-4 py-2 w-64"
          />
        </div>

        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left p-3">Title</th>
              <th className="text-left p-3">Category</th>
              <th className="text-left p-3">Amount</th>
              <th className="text-left p-3">Due Date</th>
              <th className="text-left p-3">Status</th>
              <th className="text-left p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6" className="text-center p-8">
                  Loading...
                </td>
              </tr>
            ) : bills.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center p-8">
                  No Bills Found
                </td>
              </tr>
            ) : (
              filteredBills.map((bill) => (
                <tr
                  key={bill.id}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="p-3">{bill.title}</td>
                  <td className="p-3">{bill.category}</td>
                  <td className="p-3">₹ {bill.amount}</td>
                  <td className="p-3">{bill.due_date}</td>

                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded-full text-white ${
                        bill.status === "Paid"
                          ? "bg-green-500"
                          : "bg-red-500"
                      }`}
                    >
                      {bill.status}
                    </span>
                  </td>

                  <td className="p-3">
                    <button 
                      onClick={() => {
                        setSelectedBill(bill);
                        setShowEditModal(true);
                    }}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded mr-2"
                    >
                      Edit
                    </button>

                    <button
                    onClick={() => deleteBill(bill.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded mr-2"
                    >
                      Delete
                    </button>

                    <button
                    onClick={() => payBill(bill.id)}
                    disabled={bill.status === "Paid"}
                    className={`px-3 py-1 rounded text-white ${
                       bill.status === "Paid"
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-green-600 hover:bg-green-700"
                    }`}
                    >
                    {bill.status === "Paid" ? "Paid" : "Pay"}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <AddBillModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onSuccess={() => {
          fetchBills();
          fetchBillStats();
          setShowModal(false);
        }}
      />
      <EditBillModal
        show={showEditModal}
        bill={selectedBill}
        onClose={() => {
        setShowEditModal(false);
        setSelectedBill(null);
        }}
        onSuccess={() => {
        fetchBills();
        fetchBillStats();
        }}
    />
    </div>
  );
}

export default Bill;