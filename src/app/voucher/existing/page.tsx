"use client";

import { useEffect, useRef } from "react";
import Header from "../../../components/Header";
import AddVoucherItem from "../../../components/AddVoucherItem";
import VoucherItems from "../../../components/VoucherItems";
import { DEFAULT_ITEMS } from "../../../lib/defaultItems";
import type { VoucherItem } from "../../../lib/types";
import { useVoucher } from "@/context/VoucherContext";
import ProtectedRoute from "../../../components/ProtectedRoute";

export default function ExistingVoucher() {
  const { items, setItems } = useVoucher();
  const initializedRef = useRef(false);

  useEffect(() => {
    if (!initializedRef.current && items.length === 0) {
      setItems(DEFAULT_ITEMS);
    }
    initializedRef.current = true;
  }, [items.length, setItems]);

  const handleReset = () => {
    if (
      confirm(
        "Are you sure you want to reset the voucher? This will restore default items.",
      )
    ) {
      setItems(DEFAULT_ITEMS);
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-slate-900 flex flex-col">
        <Header />
        <main className="container mx-auto px-4 py-8 flex-1">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-semibold text-slate-100">
              📋 Existing Voucher
            </h1>
            <button
              onClick={handleReset}
              className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors font-medium"
            >
              Reset to Default
            </button>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <AddVoucherItem />
            <VoucherItems mode="existing" />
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
