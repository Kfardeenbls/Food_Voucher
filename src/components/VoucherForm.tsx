"use client";

import type { ChangeEvent } from "react";

interface VoucherFormProps {
  itemName: string;
  setItemName: (name: string) => void;
  rate: string;
  setRate: (rate: string) => void;
  quantity: string;
  setQuantity: (qty: string) => void;
  onAddItem: () => void;
}

export default function VoucherForm({
  itemName,
  setItemName,
  rate,
  setRate,
  quantity,
  setQuantity,
  onAddItem,
}: VoucherFormProps) {
  const handleRateChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setRate(value === "" ? "" : value.replace(/[^0-9.]/g, ""));
  };

  const handleQuantityChange = (event: ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setQuantity(value === "" ? "" : value.replace(/[^0-9]/g, ""));
  };

  const isAddDisabled =
    itemName.trim() === "" ||
    rate.trim() === "" ||
    quantity.trim() === "" ||
    Number(rate) <= 0 ||
    Number(quantity) <= 0;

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
            id="itemName"
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            placeholder="Enter item name"
            className="mt-3 w-full rounded-2xl bg-slate-800 text-slate-100 border border-slate-600 px-4 py-3 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </label>

        <div className="grid gap-5 md:grid-cols-2">
          <label className="block text-sm text-slate-300">
            <span className="font-medium text-slate-100">Rate</span>
            <input
              type="number"
              id="rate"
              value={rate}
              onChange={handleRateChange}
              placeholder="Enter rate"
              inputMode="decimal"
              step="0.01"
              min="0"
              className="mt-3 w-full rounded-2xl bg-slate-800 text-slate-100 border border-slate-600 px-4 py-3 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </label>

          <label className="block text-sm text-slate-300">
            <span className="font-medium text-slate-100">Quantity</span>
            <input
              type="number"
              id="quantity"
              value={quantity}
              onChange={handleQuantityChange}
              placeholder="Enter qty"
              inputMode="numeric"
              step="1"
              min="1"
              className="mt-3 w-full rounded-2xl bg-slate-800 text-slate-100 border border-slate-600 px-4 py-3 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </label>
        </div>

        <button
          onClick={onAddItem}
          disabled={isAddDisabled}
          className="w-full rounded-2xl bg-blue-600 px-4 py-3 text-base font-semibold text-white transition-all duration-200 hover:bg-blue-700 disabled:bg-slate-700 disabled:text-slate-400 disabled:cursor-not-allowed"
        >
          Add Item
        </button>
      </div>
    </div>
  );
}
