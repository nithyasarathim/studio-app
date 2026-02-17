import React, { useState, useEffect } from "react";
import { Invoice } from "./types";
import Dashboard from "./components/Dashboard";
import InvoiceForm from "./components/InvoiceForm";
import InvoicePreview from "./components/InvoicePreview";

type View = "orders" | "create" | "preview";

const STORAGE_KEY = "vennila_studio_orders";

const App: React.FC = () => {
  const [view, setView] = useState<View>("orders");
  const [orders, setOrders] = useState<Invoice[]>([]);
  const [currentOrder, setCurrentOrder] = useState<Invoice | null>(null);

  // ✅ Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      setOrders(JSON.parse(saved));
    }
  }, []);

  // ✅ Save to localStorage whenever orders change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  }, [orders]);

  // ✅ Create New Order
  const handleCreateNew = () => {
    const newOrder: Invoice = {
      id: Date.now().toString(),
      clientName: "",
      clientPhone: "",
      date: new Date().toISOString(),
      totalPrice: 0,
      status: "draft",
      items: [
        {
          id: Date.now().toString(),
          name: "",
          description: "",
          quantity: 1,
          price: 0,
        },
      ],
    };

    setCurrentOrder(newOrder);
    setView("create");
  };

  // ✅ Save Order
  const saveOrder = (order: Invoice) => {
    const updated = [...orders.filter((o) => o.id !== order.id), order];

    setOrders(updated);
    setView("orders");
  };

  // ✅ Edit
  const handleEdit = (order: Invoice) => {
    setCurrentOrder(order);
    setView("create");
  };

  // ✅ Preview
  const handlePreview = (order: Invoice) => {
    setCurrentOrder(order);
    setView("preview");
  };

  // ✅ Delete Order
  const handleDelete = (id: string) => {
    const confirmed = window.confirm("Delete this order?");
    if (!confirmed) return;

    const filtered = orders.filter((o) => o.id !== id);
    setOrders(filtered);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex justify-center px-4 py-6">
      <div className="w-full max-w-lg">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-xl sm:text-2xl font-bold">📸 Studio Orders</h1>

          {view === "orders" && (
            <button
              onClick={handleCreateNew}
              className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-lg text-sm font-semibold transition"
            >
              + New Order
            </button>
          )}
        </div>

        {/* ORDERS TAB */}
        {view === "orders" && (
          <Dashboard
            invoices={orders}
            onEdit={handleEdit}
            onPreview={handlePreview}
            onDelete={handleDelete}
          />
        )}

        {/* CREATE / EDIT TAB */}
        {view === "create" && currentOrder && (
          <InvoiceForm
            invoice={currentOrder}
            onSave={saveOrder}
            onCancel={() => setView("orders")}
          />
        )}

        {/* PREVIEW TAB */}
        {view === "preview" && currentOrder && (
          <div className="space-y-4">
            <button
              onClick={() => setView("orders")}
              className="text-sm bg-slate-800 px-4 py-2 rounded-lg hover:bg-slate-700 transition"
            >
              ← Back
            </button>

            <InvoicePreview invoice={currentOrder} />

            <button
              onClick={() => window.print()}
              className="w-full py-4 bg-blue-600 hover:bg-blue-500 rounded-xl font-bold uppercase tracking-wider shadow-lg shadow-blue-500/20"
            >
              Download / Print PDF
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default App;
