// src/components/CreateInvoiceCard.jsx
import React from "react";
import { MdAddCircleOutline } from "react-icons/md";

export default function CreateInvoiceCard({ onCreate }) {
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border">
      <div
        onClick={onCreate}
        className="p-4 mb-4 border rounded-2xl bg-gradient-to-r from-purple-100 to-pink-100 shadow hover:shadow-lg cursor-pointer transition select-none"
      >
        <div className="flex items-center justify-center h-24 text-purple-600 font-semibold text-lg gap-2">
          <MdAddCircleOutline className="w-7 h-7" />
          Create New Invoice
        </div>
      </div>
    </div>
  );
}
