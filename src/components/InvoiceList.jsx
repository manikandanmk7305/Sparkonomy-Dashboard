// src/components/InvoiceList.jsx
import React from "react";

const STATUS_CLASSES = {
  Paid: "bg-green-100 text-green-700",
  Pending: "bg-yellow-100 text-yellow-700",
  Overdue: "bg-red-100 text-red-700",
  "Partially Paid": "bg-yellow-50 text-yellow-700",
  Awaited: "bg-orange-100 text-orange-700",
  Draft: "bg-gray-100 text-gray-700",
  Disputed: "bg-pink-100 text-pink-700",
};

export default function InvoiceList({ invoices = [] }) {
  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold mb-3">Your Invoices</h2>

      <div className="space-y-3">
        {invoices.map((inv) => (
          <div
            key={inv.id}
            className="flex items-center justify-between p-4 border rounded-xl bg-white shadow-sm"
          >
            {/* Left Side */}
            <div>
              <div className="font-medium text-gray-800">{inv.client}</div>
              <div className="text-sm text-gray-500">
                ₹{Number(inv.amount).toLocaleString()}, Due: {inv.due}
              </div>
            </div>

            {/* Right Side - Status */}
            <div>
              <span
                className={`px-3 py-1 rounded-full text-sm font-medium ${STATUS_CLASSES[inv.status]}`}
              >
                {inv.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
