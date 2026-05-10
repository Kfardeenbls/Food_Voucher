"use client";

import { useState, type DragEvent } from "react";
import { calculateItemTotal } from "../lib/calculations";
import type { VoucherItem } from "../lib/types";
import { useVoucher } from "@/context/VoucherContext";

type VoucherItemsProps = {
  mode: "existing" | "new";
};

export default function VoucherItems({ mode }: VoucherItemsProps) {
  const { items, setItems } = useVoucher();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editRate, setEditRate] = useState("");
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  const handleEditItem = (item: VoucherItem) => {
    setEditingId(item.id);
    setEditName(item.name);
    setEditRate(item.rate.toString());
  };

  const handleSaveItem = () => {
    // Saves edited item changes immutably to context state
    if (!editingId || !editName.trim() || !editRate) return;

    const parsedRate = parseFloat(editRate);

    setItems(
      items.map((item: VoucherItem) =>
        item.id === editingId
          ? {
              ...item,
              name: editName.trim(),
              rate: parsedRate,
              total: calculateItemTotal(parsedRate, item.quantity),
            }
          : item,
      ),
    );

    setEditingId(null);
    setEditName("");
    setEditRate("");
  };

  const handleDeleteItem = (id: string) => {
    // Removes an item from the voucher items array immutably
    setItems(items.filter((item: VoucherItem) => item.id !== id));
  };

  const handleDragStart =
    (index: number) => (event: DragEvent<HTMLTableRowElement>) => {
      setDraggedIndex(index);
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", index.toString());
    };

  const handleDragOver =
    (index: number) => (event: DragEvent<HTMLTableRowElement>) => {
      event.preventDefault();
      setDragOverIndex(index);
    };

  const handleDrop =
    (index: number) => (event: DragEvent<HTMLTableRowElement>) => {
      event.preventDefault();
      if (draggedIndex === null || draggedIndex === index) {
        setDraggedIndex(null);
        setDragOverIndex(null);
        return;
      }

      const updatedItems = [...items];
      const [movedItem] = updatedItems.splice(draggedIndex, 1);
      const targetIndex = draggedIndex < index ? index - 1 : index;
      updatedItems.splice(targetIndex, 0, movedItem);
      setItems(updatedItems);
      setDraggedIndex(null);
      setDragOverIndex(null);
    };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  if (mode === "new" && items.length === 0) return null;

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl shadow-sm p-6 transition-all duration-200 hover:bg-slate-750">
      <h2 className="text-2xl font-semibold text-slate-100 mb-4">
        Voucher Items
      </h2>
      {items.length === 0 ? (
        <p className="text-slate-400">No items added yet.</p>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-700">
          <table className="min-w-full table-auto">
            <thead>
              <tr className="bg-slate-700">
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-200 uppercase tracking-wider">
                  Item Name
                </th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-200 uppercase tracking-wider">
                  Rate
                </th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody className="bg-slate-900 divide-y divide-slate-700">
              {items.map((item: VoucherItem, index: number) => (
                <tr
                  key={item.id}
                  draggable={editingId === null}
                  onDragStart={handleDragStart(index)}
                  onDragOver={handleDragOver(index)}
                  onDrop={handleDrop(index)}
                  onDragEnd={handleDragEnd}
                  className={`transition-colors hover:bg-slate-800 ${draggedIndex === index ? "opacity-70" : ""} ${dragOverIndex === index ? "bg-slate-800" : ""}`}
                >
                  <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-slate-100 flex items-center gap-3">
                    <span
                      className="cursor-grab text-slate-400 hover:text-white select-none"
                      aria-hidden="true"
                    >
                      ☰
                    </span>
                    {editingId === item.id ? (
                      <input
                        type="text"
                        value={editName}
                        onChange={(e) => setEditName(e.target.value)}
                        className="w-full rounded-2xl bg-slate-800 text-slate-100 border border-slate-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      item.name
                    )}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-300">
                    {editingId === item.id ? (
                      <input
                        type="number"
                        value={editRate}
                        onChange={(e) => setEditRate(e.target.value)}
                        min="0"
                        step="0.01"
                        className="w-28 rounded-2xl bg-slate-800 text-slate-100 border border-slate-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    ) : (
                      item.rate.toFixed(2)
                    )}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap text-right space-x-3">
                    {editingId === item.id ? (
                      <button
                        type="button"
                        onClick={handleSaveItem}
                        className="text-green-400 hover:text-green-600 cursor-pointer font-medium"
                      >
                        Save
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleEditItem(item)}
                        disabled={editingId !== null}
                        className="text-blue-400 hover:text-blue-600 cursor-pointer font-medium disabled:text-slate-500 disabled:hover:text-slate-500"
                      >
                        Edit
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleDeleteItem(item.id)}
                      className="text-red-400 hover:text-red-600 cursor-pointer font-medium"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
