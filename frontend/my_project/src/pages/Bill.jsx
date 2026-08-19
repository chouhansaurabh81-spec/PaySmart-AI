import { useEffect, useState } from "react";
import {
  FaFileInvoiceDollar,
  FaCheckCircle,
  FaClock,
  FaMoneyBillWave,
  FaPlus,
  FaSearch,
  FaEdit,
  FaTrash,
  FaCreditCard,
} from "react-icons/fa";

import { FaCalendarDays } from "react-icons/fa6";

import api from "../services/api";

import AddBillModal from "../components/bills/AddBillModal";
import EditBillModal from "../components/bills/EditBillModal";
import PaymentModal from "../components/bills/PaymentModal";

function Bill() {
  const [stats, setStats] = useState({
    total_bills: 0,
    paid_bills: 0,
    pending_bills: 0,
    pending_amount: 0,
  });

  const [bills, setBills] = useState([]);
  const [upcomingBills, setUpcomingBills] = useState([]);

  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  const [selectedBill, setSelectedBill] = useState(null);
  const [search, setSearch] = useState("");

  // ==============================
  // Fetch Data
  // ==============================

  useEffect(() => {
    fetchBillStats();
    fetchBills();
    fetchUpcomingBills();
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

  const fetchUpcomingBills = async () => {
    try {
      const response = await api.get("/bill/upcoming");
      setUpcomingBills(response.data);
    } catch (error) {
      console.error("Error fetching upcoming bills:", error);
    }
  };

  // ==============================
  // Delete Bill
  // ==============================

  const deleteBill = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this bill?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/bill/${id}`);

      await fetchBills();
      await fetchBillStats();
      await fetchUpcomingBills();

      alert("Bill deleted successfully.");
    } catch (error) {
      console.error(error);
      alert("Unable to delete bill.");
    }
  };

  // ==============================
  // Pay Bill
  // ==============================

  const payBill = async (id, paymentMethod) => {
    try {
      await api.patch(`/bill/${id}/pay`, null, {
        params: {
          payment_method: paymentMethod,
        },
      });

      await fetchBills();
      await fetchBillStats();
      await fetchUpcomingBills();

      setShowPaymentModal(false);
      setSelectedBill(null);

      alert("Bill paid successfully.");
    } catch (error) {
      console.error("Payment error:", error);
      alert("Unable to pay bill.");
    }
  };

  // ==============================
  // Search
  // ==============================

  const filteredBills = bills.filter((bill) => {
    const title = bill.title?.toLowerCase() || "";
    const category = bill.category?.toLowerCase() || "";
    const searchText = search.toLowerCase();

    return (
      title.includes(searchText) ||
      category.includes(searchText)
    );
  });

  // ==============================
  // Currency Formatter
  // ==============================

  const formatAmount = (amount) => {
    return Number(amount || 0).toLocaleString("en-IN");
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">

      {/* ===================================== */}
      {/* Header */}
      {/* ===================================== */}

      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

        <div>
          <div className="flex items-center gap-3">

            <div className="bg-blue-600 text-white p-3 rounded-xl shadow-lg">
              <FaFileInvoiceDollar className="text-2xl" />
            </div>

            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
                Bill Management
              </h1>

              <p className="text-gray-500 mt-1">
                Manage your bills, payments and upcoming dues
              </p>
            </div>

          </div>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg transition duration-200"
        >
          <FaPlus />
          Add Bill
        </button>

      </div>


      {/* ===================================== */}
      {/* Statistics Cards */}
      {/* ===================================== */}

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

        {/* Total Bills */}

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition">

          <div className="flex justify-between items-start">

            <div>
              <p className="text-gray-500 text-sm font-medium">
                Total Bills
              </p>

              <h2 className="text-3xl font-bold text-gray-800 mt-2">
                {stats.total_bills}
              </h2>

              <p className="text-xs text-gray-400 mt-2">
                All your bills
              </p>
            </div>

            <div className="bg-blue-100 text-blue-600 p-4 rounded-xl">
              <FaFileInvoiceDollar className="text-xl" />
            </div>

          </div>

        </div>


        {/* Paid Bills */}

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition">

          <div className="flex justify-between items-start">

            <div>
              <p className="text-gray-500 text-sm font-medium">
                Paid Bills
              </p>

              <h2 className="text-3xl font-bold text-green-600 mt-2">
                {stats.paid_bills}
              </h2>

              <p className="text-xs text-gray-400 mt-2">
                Successfully paid
              </p>
            </div>

            <div className="bg-green-100 text-green-600 p-4 rounded-xl">
              <FaCheckCircle className="text-xl" />
            </div>

          </div>

        </div>


        {/* Pending Bills */}

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition">

          <div className="flex justify-between items-start">

            <div>
              <p className="text-gray-500 text-sm font-medium">
                Pending Bills
              </p>

              <h2 className="text-3xl font-bold text-yellow-600 mt-2">
                {stats.pending_bills}
              </h2>

              <p className="text-xs text-gray-400 mt-2">
                Waiting for payment
              </p>
            </div>

            <div className="bg-yellow-100 text-yellow-600 p-4 rounded-xl">
              <FaClock className="text-xl" />
            </div>

          </div>

        </div>


        {/* Pending Amount */}

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-lg transition">

          <div className="flex justify-between items-start">

            <div>
              <p className="text-gray-500 text-sm font-medium">
                Pending Amount
              </p>

              <h2 className="text-3xl font-bold text-red-600 mt-2">
                ₹ {formatAmount(stats.pending_amount)}
              </h2>

              <p className="text-xs text-gray-400 mt-2">
                Amount to be paid
              </p>
            </div>

            <div className="bg-red-100 text-red-600 p-4 rounded-xl">
              <FaMoneyBillWave className="text-xl" />
            </div>

          </div>

        </div>

      </div>


      {/* ===================================== */}
      {/* Upcoming Bills */}
      {/* ===================================== */}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-8">

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">

          <div>
            <h2 className="text-2xl font-bold text-gray-800">
              Upcoming Bills
            </h2>

            <p className="text-gray-500 text-sm mt-1">
              Bills due in the next 7 days
            </p>
          </div>

          <div className="bg-orange-100 text-orange-600 px-4 py-2 rounded-lg text-sm font-semibold">
            {upcomingBills.length} Upcoming
          </div>

        </div>


        {upcomingBills.length === 0 ? (

          <div className="text-center py-10">

            <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaCalendarDays className="text-gray-400 text-2xl" />
            </div>

            <p className="text-gray-500">
              No upcoming bills in the next 7 days.
            </p>

          </div>

        ) : (

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

            {upcomingBills.map((bill) => (

              <div
                key={bill.id}
                className="border border-gray-200 rounded-2xl p-5 hover:shadow-lg hover:-translate-y-1 transition duration-200"
              >

                <div className="flex justify-between items-start">

                  <div className="flex items-center gap-3">

                    <div className="bg-orange-100 text-orange-600 p-3 rounded-xl">
                      <FaFileInvoiceDollar />
                    </div>

                    <div>
                      <h3 className="font-bold text-gray-800">
                        {bill.title}
                      </h3>

                      <p className="text-sm text-gray-500">
                        {bill.category}
                      </p>
                    </div>

                  </div>

                  <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-semibold">
                    Pending
                  </span>

                </div>


                <div className="mt-5">

                  <p className="text-2xl font-bold text-red-600">
                    ₹ {formatAmount(bill.amount)}
                  </p>

                  <div className="flex items-center gap-2 text-gray-500 text-sm mt-3">
                    <FaCalendarDays />

                    <span>
                      Due:{" "}
                      <span className="font-semibold text-gray-700">
                        {bill.due_date}
                      </span>
                    </span>
                  </div>

                </div>


                {bill.notes && (
                  <p className="text-sm text-gray-500 mt-3 border-t pt-3">
                    {bill.notes}
                  </p>
                )}

              </div>

            ))}

          </div>

        )}

      </div>


      {/* ===================================== */}
      {/* Bills Table */}
      {/* ===================================== */}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">

        {/* Table Header */}

        <div className="p-6 border-b border-gray-100">

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">

            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                All Bills
              </h2>

              <p className="text-gray-500 text-sm mt-1">
                View and manage all your bills
              </p>
            </div>


            {/* Search */}

            <div className="relative w-full md:w-80">

              <FaSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />

              <input
                type="text"
                placeholder="Search bill or category..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full border border-gray-200 rounded-xl pl-11 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />

            </div>

          </div>

        </div>


        {/* Table */}

        <div className="overflow-x-auto">

          <table className="w-full min-w-[1000px]">

            <thead className="bg-gray-50">

              <tr>

                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                  Bill
                </th>

                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                  Category
                </th>

                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                  Amount
                </th>

                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                  Due Date
                </th>

                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                  Payment
                </th>

                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                  Status
                </th>

                <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                  Actions
                </th>

              </tr>

            </thead>


            <tbody>

              {loading ? (

                <tr>
                  <td
                    colSpan="7"
                    className="text-center py-12 text-gray-500"
                  >
                    Loading bills...
                  </td>
                </tr>

              ) : filteredBills.length === 0 ? (

                <tr>

                  <td
                    colSpan="7"
                    className="text-center py-14"
                  >

                    <div className="flex flex-col items-center">

                      <div className="bg-gray-100 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                        <FaFileInvoiceDollar className="text-gray-400 text-2xl" />
                      </div>

                      <p className="font-semibold text-gray-700">
                        No Bills Found
                      </p>

                      <p className="text-gray-400 text-sm mt-1">
                        Try another search or add a new bill.
                      </p>

                    </div>

                  </td>

                </tr>

              ) : (

                filteredBills.map((bill) => (

                  <tr
                    key={bill.id}
                    className="border-t border-gray-100 hover:bg-blue-50/40 transition"
                  >

                    {/* Bill */}

                    <td className="px-6 py-4">

                      <div className="flex items-center gap-3">

                        <div className="bg-blue-100 text-blue-600 p-3 rounded-xl">
                          <FaFileInvoiceDollar />
                        </div>

                        <div>

                          <p className="font-semibold text-gray-800">
                            {bill.title}
                          </p>

                          {bill.notes && (
                            <p className="text-xs text-gray-400 max-w-[180px] truncate">
                              {bill.notes}
                            </p>
                          )}

                        </div>

                      </div>

                    </td>


                    {/* Category */}

                    <td className="px-6 py-4">

                      <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-lg text-sm">
                        {bill.category}
                      </span>

                    </td>


                    {/* Amount */}

                    <td className="px-6 py-4">

                      <p className="font-bold text-gray-800">
                        ₹ {formatAmount(bill.amount)}
                      </p>

                    </td>


                    {/* Due Date */}

                    <td className="px-6 py-4">

                      <div className="flex items-center gap-2 text-gray-600">

                        <FaCalendarDays className="text-gray-400" />

                        {bill.due_date}

                      </div>

                    </td>


                    {/* Payment */}

                    <td className="px-6 py-4">

                      <div>

                        <p className="text-sm font-medium text-gray-700">
                          {bill.payment_method || "Not Paid"}
                        </p>

                        <p className="text-xs text-gray-400">
                          {bill.payment_date || "-"}
                        </p>

                      </div>

                    </td>


                    {/* Status */}

                    <td className="px-6 py-4">

                      <span
                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold ${
                          bill.status === "Paid"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                        }`}
                      >

                        {bill.status === "Paid" ? (
                          <FaCheckCircle />
                        ) : (
                          <FaClock />
                        )}

                        {bill.status}

                      </span>

                    </td>


                    {/* Actions */}

                    <td className="px-6 py-4">

                      <div className="flex items-center gap-2">

                        {/* Edit */}

                        <button
                          onClick={() => {
                            setSelectedBill(bill);
                            setShowEditModal(true);
                          }}
                          title="Edit Bill"
                          className="p-2.5 rounded-lg bg-blue-100 text-blue-600 hover:bg-blue-600 hover:text-white transition"
                        >
                          <FaEdit />
                        </button>


                        {/* Delete */}

                        <button
                          onClick={() => deleteBill(bill.id)}
                          title="Delete Bill"
                          className="p-2.5 rounded-lg bg-red-100 text-red-600 hover:bg-red-600 hover:text-white transition"
                        >
                          <FaTrash />
                        </button>


                        {/* Pay */}

                        <button
                          onClick={() => {
                            setSelectedBill(bill);
                            setShowPaymentModal(true);
                          }}
                          disabled={bill.status === "Paid"}
                          title={
                            bill.status === "Paid"
                              ? "Already Paid"
                              : "Pay Bill"
                          }
                          className={`p-2.5 rounded-lg transition ${
                            bill.status === "Paid"
                              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                              : "bg-green-100 text-green-600 hover:bg-green-600 hover:text-white"
                          }`}
                        >
                          <FaCreditCard />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>

        </div>


        {/* Footer */}

        {!loading && filteredBills.length > 0 && (

          <div className="px-6 py-4 border-t bg-gray-50">

            <p className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-semibold text-gray-700">
                {filteredBills.length}
              </span>{" "}
              bill{filteredBills.length !== 1 ? "s" : ""}
            </p>

          </div>

        )}

      </div>


      {/* ===================================== */}
      {/* Add Bill Modal */}
      {/* ===================================== */}

      <AddBillModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onSuccess={() => {
          fetchBills();
          fetchBillStats();
          fetchUpcomingBills();
          setShowModal(false);
        }}
      />


      {/* ===================================== */}
      {/* Edit Bill Modal */}
      {/* ===================================== */}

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
          fetchUpcomingBills();

          setShowEditModal(false);
          setSelectedBill(null);
        }}
      />


      {/* ===================================== */}
      {/* Payment Modal */}
      {/* ===================================== */}

      <PaymentModal
        show={showPaymentModal}
        bill={selectedBill}
        onClose={() => {
          setShowPaymentModal(false);
          setSelectedBill(null);
        }}
        onConfirm={(paymentMethod) => {
          if (selectedBill) {
            payBill(selectedBill.id, paymentMethod);
          }
        }}
      />

    </div>
  );
}

export default Bill;