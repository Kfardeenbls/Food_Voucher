"use client";

import { useState } from "react";
import { calculateItemTotal } from "../lib/calculations";
import type { VoucherItem } from "../lib/types";
import { useVoucher } from "@/context/VoucherContext";

export default function AddVoucherItem() {
  const { items, setItems } = useVoucher();
  const [itemName, setItemName] = useState("");
  const [rate, setRate] = useState("");

  const handleAddItem = () => {
    if (!itemName.trim() || !rate) return;

    const parsedRate = parseFloat(rate);
    const newItem: VoucherItem = {
      id: `${Date.now()}-${Math.random()}`,
      name: itemName.trim(),
      rate: parsedRate,
      quantity: 1,
      total: calculateItemTotal(parsedRate, 1),
    };

    setItems([...items, newItem]);
    setItemName("");
    setRate("");
  };

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl p-6 shadow-sm transition-shadow duration-300 hover:-translate-y-0.5 hover:shadow-lg">
      <h2 className="text-2xl font-semibold text-slate-100 mb-5">
        Add Voucher Item
      </h2>
      <div className="grid gap-5">
        <label className="block text-sm text-slate-300">
          <span className="font-medium text-slate-100">Item Name</span>
          <input
            type="text"
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            placeholder="Enter item name"
            className="mt-3 w-full rounded-2xl bg-slate-800 text-slate-100 border border-slate-600 px-4 py-3 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </label>

        <label className="block text-sm text-slate-300">
          <span className="font-medium text-slate-100">Rate</span>
          <input
            type="number"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            placeholder="Enter rate"
            inputMode="decimal"
            step="0.01"
            min="0"
            className="mt-3 w-full rounded-2xl bg-slate-800 text-slate-100 border border-slate-600 px-4 py-3 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </label>

        <button
          onClick={handleAddItem}
          disabled={itemName.trim() === "" || rate.trim() === ""}
          className="w-full rounded-2xl bg-blue-600 px-4 py-3 text-base font-semibold text-white transition-all duration-200 hover:bg-blue-700 disabled:bg-slate-700 disabled:text-slate-400 disabled:cursor-not-allowed"
        >
          Add Item
        </button>
      </div>
    </div>
  );
}
