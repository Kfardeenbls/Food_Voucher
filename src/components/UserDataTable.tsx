"use client";

import { useState } from "react";
import { DynamicField } from "@/lib/types";
import { useVoucher } from "@/context/VoucherContext";
import DateData from "./DateData";

export default function UserDataTable() {
  const {
    mainFormData,
    setMainFormData,
    additionalCostData,
    setAdditionalCostData,
  } = useVoucher();
  const [userData, setUserData] = useState<DynamicField[]>(
    mainFormData && additionalCostData
      ? [...mainFormData, ...additionalCostData]
      : mainFormData || additionalCostData || [],
  );

  const handleValueChange = (index: number, value: string) => {
    const updated = [...userData];
    updated[index] = {
      ...updated[index],
      value: value,
    };
    setUserData(updated);
  };

  return (
    <div className="bg-slate-900 border border-slate-700 rounded-2xl p-6 mb-6">
      <div className="mb-4">
        <h2 className="text-xl font-semibold text-slate-100">
          User Data Editor
        </h2>
        <p className="text-sm text-slate-400">Edit dynamic form data</p>
      </div>
      <DateData />
      <div className="space-y-2">
        {userData.map((item: DynamicField, index: number) => (
          <div key={item.id}>
            {item.label === "Hot cook meal" && (
              <span className="text-yellow-400 font-bold text-lg">
                Adiitional cost
              </span>
            )}
            {userData && (
              <div
                className={`flex gap-2 items-center bg-slate-800 p-3 rounded-lg border border-slate-700`}
              >
                <span className="text-slate-300 font-medium min-w-0 flex-1">
                  {item.label}
                </span>
                <input
                  type="text"
                  value={item.value ?? ""}
                  onChange={(e) => handleValueChange(index, e.target.value)}
                  className="bg-slate-700 text-white px-3 py-2 rounded-lg border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500 flex-1 min-w-0"
                  placeholder="Enter value"
                />
              </div>
            )}
          </div>
        ))}
      </div>
      <button
        onClick={() => {
          setMainFormData(userData.slice(0, mainFormData?.length || 0));
          setAdditionalCostData(
            userData.slice(additionalCostData?.length || 0),
          );
        }}
        className="mt-4 bg-green-600 hover:bg-green-700 px-6 py-2 rounded-xl text-white font-medium transition"
      >
        Save Changes
      </button>
    </div>
  );
}
