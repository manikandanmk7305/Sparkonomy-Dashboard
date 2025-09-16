// src/App.jsx
import React, { useState } from "react";
import Header from "./components/Header";
import CreateInvoiceCard from "./components/CreateInvoiceCard";
import SummaryCards from "./components/SummaryCards";
import IncomeChart from "./components/IncomeChart";
import InvoiceList from "./components/InvoiceList";
import Footer from "./components/Footer";
import InvoiceFormModal from "./components/InvoiceFormModal";
import TimePeriodFilter from "./components/TimePeriodFilter";

export default function App() {
  const [invoices, setInvoices] = useState([
    { id: "001", client: "John Doe", amount: 500, status: "Paid", due: "2025-09-30" },
    { id: "002", client: "Jane Smith", amount: 1200, status: "Pending", due: "2025-10-02" },
    { id: "003", client: "Acme Corp", amount: 7500, status: "Overdue", due: "2025-09-15" },
    { id: "004", client: "Tech Solutions", amount: 3200, status: "Draft", due: "2025-10-10" },
    { id: "005", client: "Greenfield LLC", amount: 2100, status: "Partially Paid", due: "2025-09-25" },
    { id: "006", client: "Blue Ocean Ltd", amount: 9800, status: "Awaited", due: "2025-10-05" },
    { id: "007", client: "Creative Minds", amount: 4500, status: "Disputed", due: "2025-09-20" },
  ]);

  const [showForm, setShowForm] = useState(false);

  const handleCreateInvoice = (invoiceData) => {
    const newId = String(invoices.length + 1).padStart(3, "0");
    const newInvoice = { id: newId, ...invoiceData };
    setInvoices((prev) => [...prev, newInvoice]);
    setShowForm(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 flex justify-center">
      <div className="w-full max-w-md bg-white rounded-xl shadow-md overflow-hidden">
        <Header />
        <main className="p-4 space-y-4">
          <CreateInvoiceCard onCreate={() => setShowForm(true)} />
          <TimePeriodFilter />
          <SummaryCards />
          <IncomeChart />
          <InvoiceList invoices={invoices} />
        </main>
        <Footer />
      </div>

      {/* Modal for new invoice form */}
      {showForm && (
        <InvoiceFormModal
          onClose={() => setShowForm(false)}
          onSave={handleCreateInvoice}
        />
      )}
    </div>
  );
}
