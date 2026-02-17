import React from "react";
import { Invoice } from "../types";
import { STUDIO_DETAILS } from "../constants";

interface DashboardProps {
  invoices: Invoice[];
  onCreateNew: () => void;
  onEdit: (invoice: Invoice) => void;
  onPreview: (invoice: Invoice) => void;
  onDelete: (id: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({
  invoices,
  onCreateNew,
  onEdit,
  onPreview,
  onDelete,
}) => {
  return (
    <div className="space-y-6">
      {/* HEADER */}
      <header className="flex flex-col items-center py-6">
        <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-blue-500 to-blue-300 p-0.5 mb-3">
          <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
            📸
          </div>
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-wider text-center">
          {STUDIO_DETAILS.name}
        </h1>

        <p className="text-xs text-slate-400 uppercase tracking-widest mt-1 text-center">
          {STUDIO_DETAILS.tagline}
        </p>
      </header>

      {/* TOP BAR */}
      <div className="flex justify-between items-center">
        <h2 className="text-lg sm:text-xl font-semibold">Orders</h2>

        <button
          onClick={onCreateNew}
          className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg font-medium transition text-sm sm:text-base"
        >
          + New
        </button>
      </div>

      {/* LIST */}
      <div className="space-y-3">
        {invoices.length === 0 ? (
          <div className="text-center text-slate-500 py-12 italic bg-slate-900/40 rounded-xl border border-slate-800">
            No orders found.
            <br />
            Create your first studio invoice.
          </div>
        ) : (
          invoices
            .sort(
              (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
            )
            .map((inv) => (
              <div
                key={inv.id}
                className="bg-slate-900/60 border border-slate-800 rounded-xl p-4 hover:bg-slate-900 transition"
              >
                {/* CLICK AREA */}
                <div onClick={() => onPreview(inv)} className="cursor-pointer">
                  <p className="font-semibold text-base sm:text-lg">
                    {inv.clientName || "Unnamed Client"}
                  </p>

                  <div className="flex flex-wrap gap-2 text-xs text-slate-400 mt-1 uppercase tracking-wide">
                    <span>{new Date(inv.date).toLocaleDateString()}</span>
                    <span>•</span>
                    <span>₹{inv.totalPrice.toLocaleString()}</span>
                  </div>
                </div>

                {/* ACTION BUTTONS */}
                <div className="flex justify-end gap-3 mt-4 border-t border-slate-800 pt-3">
                  {/* Edit */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onEdit(inv);
                    }}
                    className="text-xs px-3 py-1.5 rounded-md bg-slate-800 hover:bg-slate-700 transition"
                  >
                    Edit
                  </button>

                  {/* Preview */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onPreview(inv);
                    }}
                    className="text-xs px-3 py-1.5 rounded-md bg-blue-600/20 text-blue-400 hover:bg-blue-600/30 transition"
                  >
                    Preview
                  </button>

                  {/* Delete */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      const confirmDelete = window.confirm(
                        "Are you sure you want to delete this order?",
                      );
                      if (confirmDelete) {
                        onDelete(inv.id);
                      }
                    }}
                    className="text-xs px-3 py-1.5 rounded-md bg-red-600/20 text-red-400 hover:bg-red-600/30 transition"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;
