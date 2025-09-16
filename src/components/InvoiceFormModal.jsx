// src/components/InvoiceFormModal.jsx
import React, { useState } from "react";

export default function InvoiceFormModal({ onClose, onSave }) {
  const [formData, setFormData] = useState({
    client: "",
    amount: "",
    status: "Draft",
    due: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.client || !formData.amount || !formData.due) {
      alert("Please fill all required fields.");
      return;
    }
    onSave({
      ...formData,
      amount: parseFloat(formData.amount),
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-96 shadow-lg">
        <h2 className="text-xl font-bold mb-4">Create New Invoice</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            name="client"
            placeholder="Client Name"
            value={formData.client}
            onChange={handleChange}
            className="w-full border rounded p-2"
            required
          />
          <input
            type="number"
            name="amount"
            placeholder="Amount"
            value={formData.amount}
            onChange={handleChange}
            className="w-full border rounded p-2"
            required
          />
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full border rounded p-2"
          >
            <option value="Draft">Draft</option>
            <option value="Paid">Paid</option>
            <option value="Pending">Pending</option>
            <option value="Overdue">Overdue</option>
            <option value="Partially Paid">Partially Paid</option>
          </select>
          <input
            type="date"
            name="due"
            value={formData.due}
            onChange={handleChange}
            className="w-full border rounded p-2"
            required
          />

          <div className="flex justify-end gap-2 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-purple-600 text-white rounded"
            >
              Save Invoice
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
