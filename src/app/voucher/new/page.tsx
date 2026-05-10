"use client";

import { useState } from "react";
import Header from "../../../components/Header";
import AddVoucherItem from "../../../components/AddVoucherItem";
import VoucherItems from "../../../components/VoucherItems";
import { DEFAULT_ITEMS } from "../../../lib/defaultItems";
import type { VoucherItem } from "../../../lib/types";
import { useVoucher } from "@/context/VoucherContext";
import ProtectedRoute from "../../../components/ProtectedRoute";

export default function NewVoucher() {
  const { items, setItems } = useVoucher();
  const [showItems, setShowItems] = useState(false);

  const handleToggleItems = () => {
    setShowItems((prev) => !prev);
    if (!showItems) {
      setItems(DEFAULT_ITEMS);
    } else {
      setItems([]);
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-slate-900 flex flex-col">
        <Header />
        <main className="container mx-auto px-4 py-8 flex-1">
          <h1 className="text-3xl font-semibold text-slate-100 mb-8">
            ✨ Create New Voucher
          </h1>
          <div className="flex justify-end mb-4">
            <button
              type="button"
              onClick={handleToggleItems}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-xl transition"
            >
              {showItems ? "Hide Items" : "Show Items"}
            </button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <AddVoucherItem />
            <VoucherItems mode="new" />
          </div>

          {items.length > 0 && (
            <div className="mt-8 bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-sm">
              <h2 className="text-2xl font-semibold text-slate-100 mb-4">
                📊 Voucher Summary
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-slate-900 border border-slate-600 p-4 rounded-xl">
                  <p className="text-slate-400 text-sm font-normal">
                    Total Items
                  </p>
                  <p className="text-2xl font-semibold text-blue-400">
                    {items.length}
                  </p>
                </div>
                <div className="bg-slate-900 border border-slate-600 p-4 rounded-xl">
                  <p className="text-slate-400 text-sm font-normal">
                    Total Quantity
                  </p>
                  <p className="text-2xl font-semibold text-green-400">
                    {items.reduce(
                      (sum: number, item: VoucherItem) => sum + item.quantity,
                      0,
                    )}
                  </p>
                </div>
                <div className="bg-slate-900 border border-slate-600 p-4 rounded-xl">
                  <p className="text-slate-400 text-sm font-normal">
                    Grand Total
                  </p>
                  <p className="text-2xl font-semibold text-purple-400">
                    {items
                      .reduce(
                        (sum: number, item: VoucherItem) => sum + item.total,
                        0,
                      )
                      .toFixed(2)}
                  </p>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </ProtectedRoute>
  );
}
