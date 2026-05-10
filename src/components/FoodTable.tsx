"use client";

import { VoucherItem } from "../lib/types";
import { calculateGrandTotal } from "../lib/calculations";

interface FoodTableProps {
  items: VoucherItem[];
  onUpdateQuantity: (id: string, quantity: number) => void;
}

export default function FoodTable({ items, onUpdateQuantity }: FoodTableProps) {
  const grandTotal = calculateGrandTotal(items);

  return (
    <div className="bg-slate-800 border border-slate-700 rounded-2xl shadow-sm p-6 transition-all duration-200 hover:bg-slate-750">
      <h2 className="text-2xl font-semibold text-slate-100 mb-4">
        Voucher Items
      </h2>
      {items.length === 0 ? (
        <p className="text-slate-400">No items added yet.</p>
      ) : (
        <>
          <div className="overflow-x-auto rounded-2xl border border-slate-700">
            <table className="min-w-full table-auto">
              <thead>
                <tr className="bg-slate-700">
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-200 uppercase tracking-wider">
                    Item
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-200 uppercase tracking-wider">
                    Quantity
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-200 uppercase tracking-wider">
                    Rate
                  </th>
                  <th className="px-4 py-3 text-left text-xs font-semibold text-slate-200 uppercase tracking-wider">
                    Total
                  </th>
                </tr>
              </thead>
              <tbody className="bg-slate-900 divide-y divide-slate-700">
                {items.map((item) => (
                  <tr
                    key={item.id}
                    className="transition-colors hover:bg-slate-800"
                  >
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-medium text-slate-100">
                      {item.name}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm">
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) =>
                          onUpdateQuantity(
                            item.id,
                            parseInt(e.target.value) || 1,
                          )
                        }
                        className="w-20 rounded-2xl bg-slate-800 text-slate-100 border border-slate-700 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm text-slate-300">
                      {item.rate.toFixed(2)}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-semibold text-slate-100">
                      {item.total.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 text-right border-t border-slate-700 pt-4">
            <p className="text-xl font-semibold text-slate-100">
              Grand Total: {grandTotal.toFixed(2)}
            </p>
          </div>
        </>
      )}
    </div>
  );
}
