// src/components/InvoiceCard.jsx
import React from "react";
// import { Bell, Edit } from "lucide-react"; // optional icons

const STATUS_CLASSES = {
  Paid: "bg-green-100 text-green-800",
  Pending: "bg-yellow-100 text-yellow-800",
  Overdue: "bg-red-100 text-red-800",
  Draft: "bg-gray-100 text-gray-800",
  "Partially Paid": "bg-blue-100 text-blue-800",
  Disputed: "bg-orange-100 text-orange-800",
  Awaited: "bg-purple-100 text-purple-800",
};

export default function InvoiceCard({ id, client, amount, due, status }) {
  const statusClass = STATUS_CLASSES[status] ?? "bg-gray-100 text-gray-800";
  const formattedAmount =
    typeof amount === "number" ? `$${amount.toLocaleString()}` : amount;

  return (
    <div className="flex items-center justify-between p-3 bg-white rounded-lg border shadow-sm">
      {/* Left side: Avatar + client */}
      <div className="flex items-start gap-3">
        <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-sm font-semibold text-gray-700">
          {client?.[0] ?? "#"}
        </div>
        <div>
          <div className="text-sm font-semibold">{client}</div>
          <div className="text-xs text-gray-400">Due: {due}</div>
        </div>
      </div>

      {/* Right side: Amount + status */}
      <div className="flex flex-col items-end gap-2">
        <div className="text-sm font-medium">{formattedAmount}</div>
        <div className="flex items-center gap-1">
          <span
            className={`px-3 py-1 rounded-full text-xs font-semibold ${statusClass}`}
          >
            {status}
          </span>

          {/* Optional icons based on status */}
          {status === "Overdue" || status === "Awaited" ? (
            <Bell className="w-4 h-4 text-gray-400" />
          ) : null}
          {status === "Draft" ? (
            <Edit className="w-4 h-4 text-gray-400" />
          ) : null}
        </div>
      </div>
    </div>
  );
}
