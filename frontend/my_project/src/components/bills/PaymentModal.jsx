import { useState } from "react";

function PaymentModal({ show, bill, onClose, onConfirm }) {
  const [paymentMethod, setPaymentMethod] = useState("UPI");

  if (!show || !bill) {
    return null;
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    onConfirm(paymentMethod);
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6">

        {/* Header */}

        <div className="flex justify-between items-center mb-6">

          <h2 className="text-2xl font-bold text-gray-800">
            Pay Bill
          </h2>

          <button
            onClick={onClose}
            className="text-gray-500 hover:text-red-500 text-2xl"
          >
            ✕
          </button>

        </div>

        {/* Bill Information */}

        <div className="bg-gray-100 rounded-xl p-4 mb-6">

          <p className="text-gray-500 text-sm">
            Bill Title
          </p>

          <p className="text-lg font-semibold text-gray-800">
            {bill.title}
          </p>

          <div className="flex justify-between mt-3">

            <div>
              <p className="text-gray-500 text-sm">
                Category
              </p>

              <p className="font-medium">
                {bill.category}
              </p>
            </div>

            <div className="text-right">

              <p className="text-gray-500 text-sm">
                Amount
              </p>

              <p className="text-xl font-bold text-red-600">
                ₹ {bill.amount}
              </p>

            </div>

          </div>

        </div>

        {/* Payment Form */}

        <form onSubmit={handleSubmit}>

          <label className="block text-gray-700 font-semibold mb-2">
            Payment Method
          </label>

          <select
            value={paymentMethod}
            onChange={(e) => setPaymentMethod(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 mb-6 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >

            <option value="UPI">
              UPI
            </option>

            <option value="Cash">
              Cash
            </option>

            <option value="Debit Card">
              Debit Card
            </option>

            <option value="Credit Card">
              Credit Card
            </option>

            <option value="Net Banking">
              Net Banking
            </option>

          </select>

          {/* Buttons */}

          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-700"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2 rounded-lg bg-green-600 hover:bg-green-700 text-white font-semibold"
            >
              Confirm Payment
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default PaymentModal;