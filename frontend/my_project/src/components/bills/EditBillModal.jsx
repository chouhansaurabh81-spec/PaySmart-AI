import { useEffect, useState } from "react";
import api from "../../services/api";

function EditBillModal({ show, onClose, bill, onSuccess }) {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    amount: "",
    due_date: "",
    notes: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (bill) {
      setFormData({
        title: bill.title || "",
        category: bill.category || "",
        amount: bill.amount || "",
        due_date: bill.due_date
          ? bill.due_date.split("T")[0]
          : "",
        notes: bill.notes || "",
      });
    }
  }, [bill]);

  if (!show || !bill) return null;

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      console.log("Sending Data:", formData);

      await api.put(`/bill/${bill.id}`, {
      title: formData.title,
      category: formData.category,
      amount: Number(formData.amount),
      due_date: formData.due_date,
      notes: formData.notes || null,
      });

      alert("Bill updated successfully.");

      onSuccess();
      onClose();
    } catch (error) {
      console.error(error);
      alert("Unable to update bill.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white w-full max-w-lg rounded-xl p-6 shadow-xl">

        <h2 className="text-2xl font-bold mb-6">
          Edit Bill
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">

          <input
            type="text"
            name="title"
            placeholder="Title"
            value={formData.title}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />

          <input
            type="text"
            name="category"
            placeholder="Category"
            value={formData.category}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />

          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={formData.amount}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />

          <input
            type="date"
            name="due_date"
            value={formData.due_date}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            required
          />

          <textarea
            name="notes"
            placeholder="Notes"
            value={formData.notes}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg"
            rows="3"
          />

          <div className="flex justify-end gap-3">

            <button
              type="button"
              onClick={onClose}
              className="bg-gray-500 text-white px-5 py-2 rounded-lg"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg"
            >
              {loading ? "Updating..." : "Update Bill"}
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default EditBillModal;