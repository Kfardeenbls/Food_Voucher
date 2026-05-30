"use client";

import { useEffect, useMemo, useState } from "react";
import { DEFAULT_ITEMS, DEFAULT_FOODCALC } from "@/lib/defaultItems";
import { useVoucher } from "@/context/VoucherContext";
import { calculateColumn2 } from "@/lib/calculations";
import {
  convertToAdditionalMappedItems,
  getValue,
  getValueForAdditional,
} from "@/lib/support";

export default function VoucherTable() {
  const {
    items,
    setItems,
    mainFormData,
    setFinalVoucherTableData,
    additionalCostData,
    dateData,
  } = useVoucher();

  const MULTIPLIER = 12;

  const getSafeNumber = (val: unknown): number | null => {
    const num = Number(val);
    return Number.isNaN(num) ? null : num;
  };

  const getValueByName = (
    fields: { name: string; value: string }[],
    name: string,
  ): number | null => {
    const field = fields.find(
      (field) => field.name.toLowerCase().trim() === name.toLowerCase().trim(),
    );
    return getSafeNumber(field?.value);
  };

  const children = getValueByName(mainFormData, "children") ?? 0;
  const pregnant = getValueByName(mainFormData, "pregnant") ?? 0;
  const lactating = getValueByName(mainFormData, "lactating") ?? 0;

  const currentRates = useMemo(
    () =>
      DEFAULT_ITEMS.map((defaultItem) => {
        const matchedItem = items.find(
          (item) => item.name === defaultItem.name,
        );
        return {
          name: defaultItem.name,
          rate: matchedItem?.rate ?? defaultItem.rate,
        };
      }),
    [items],
  );

  const [editableRates, setEditableRates] = useState(currentRates);
  const [isEditMode, setIsEditMode] = useState(false);

  const handleRateChange = (index: number, value: string) => {
    const parsed = Number(value);
    setEditableRates((prev) =>
      prev.map((item, i) =>
        i === index
          ? {
              ...item,
              rate: Number.isNaN(parsed) ? item.rate : parsed,
            }
          : item,
      ),
    );
  };

  const startEditing = () => {
    setEditableRates(currentRates);
    setIsEditMode(true);
  };

  const handleSave = () => {
    // Save edited rates back to context using the default item structure
    const updatedItems = DEFAULT_ITEMS.map((defaultItem, index) => ({
      ...defaultItem,
      rate: editableRates[index]?.rate ?? defaultItem.rate,
    }));
    setItems(updatedItems);
    setIsEditMode(false);
  };

  const editableRateMap = useMemo(
    () => new Map(editableRates.map((item) => [item.name, item.rate])),
    [editableRates],
  );

  const computedRows = useMemo(() => {
    return DEFAULT_ITEMS.map((item) => {
      const col2 = calculateColumn2(item.name, mainFormData, DEFAULT_FOODCALC);
      const rate = editableRateMap.get(item.name) ?? item.rate;
      const col4 =
        typeof col2 === "number" && typeof rate === "number"
          ? col2 * rate
          : "-";

      return {
        ...item,
        col2,
        rate,
        col4,
      };
    });
  }, [mainFormData, editableRateMap]);

  const firstSixSum = computedRows
    .slice(0, 6)
    .reduce(
      (sum, row) => (typeof row.col4 === "number" ? sum + row.col4 : sum),
      0,
    );

  const totalCostRow = computedRows.find(
    (row) => row.name.toLowerCase() === "total cost",
  );

  const totalCostValue =
    typeof totalCostRow?.col4 === "number" ? totalCostRow.col4 : null;

  const finalRows = useMemo(() => {
    const processedRows = computedRows.map((row) => {
      if (row.name.toLowerCase() !== "vegetables") return row;

      if (totalCostValue === null) {
        return { ...row, col2: "-", col4: "-" };
      }

      const vegCol4 = totalCostValue - firstSixSum;
      const vegCol2 =
        typeof row.rate === "number" && row.rate !== 0
          ? vegCol4 / row.rate
          : "-";

      return {
        ...row,
        col2: vegCol2,
        col4: vegCol4,
      };
    });
    return processedRows;
  }, [computedRows, totalCostValue, firstSixSum]);

  // Map finalRows to FinalVoucherItem format
  const mappedData = useMemo(() => {
    return finalRows.map((row) => ({
      id: row.id,
      label: row.name,
      quantity: (typeof row.col2 === "number" ? row.col2 : "-") as number | "-",
      rate: (typeof row.rate === "number" ? row.rate : "-") as number | "-",
      total_amount: (typeof row.col4 === "number" ? row.col4 : "-") as
        | number
        | "-",
    }));
  }, [finalRows]);

  // Store mapped data in context
  useEffect(() => {
    if (mappedData.length > 0) {
      setFinalVoucherTableData(mappedData);
    }
  }, [mappedData, setFinalVoucherTableData]);

  type MappedItem = {
    label: string;
    total_amount: number;
  };

  const hcValue = getValue("Total Cost", mappedData as MappedItem[]);
  const thrValue = getValue("Grand Total", mappedData as MappedItem[]);
  const snacksValue = getValue("Morning Snacks", mappedData as MappedItem[]);
  const mainCostTotal = hcValue + thrValue + snacksValue;

  const tableData = [
    { label: "HC", value: hcValue },
    { label: "THR", value: thrValue },
    { label: "SNACKS", value: snacksValue },
    { label: "Total", value: mainCostTotal.toFixed(2) },
  ];

  const additionalMapped = useMemo(
    () => convertToAdditionalMappedItems(additionalCostData),
    [additionalCostData],
  );

  const additionalCalculated = useMemo(() => {
    const hcMultiplier = getValueForAdditional(
      "Hot cook meal",
      additionalMapped,
    );
    const thrMultiplier = getValueForAdditional("THR", additionalMapped);
    const mspyMultiplier = getValueForAdditional("MSPY", additionalMapped);

    const hcEgg =
      Number(
        mappedData.find((item) => item.label.toLowerCase() === "egg")?.quantity,
      ) || 0;

    const thrEgg =
      Number(
        mappedData.find((item) => item.label.toLowerCase() === "grand total")
          ?.quantity,
      ) || 0;

    const mspyVal =
      Number(
        mainFormData.find((item) => item.name.toLowerCase() === "kishori")
          ?.value,
      ) || 0;

    const hcResult = Number((hcEgg * hcMultiplier).toFixed(2));
    const thrResult = Number((thrEgg * thrMultiplier).toFixed(2));
    const mspyResult = Number((mspyVal * 16 * mspyMultiplier).toFixed(2));
    const total = Number((hcResult + thrResult + mspyResult).toFixed(2));

    return {
      "Hot cook meal": {
        qty: hcEgg,
        multiplier: hcMultiplier,
        value: hcResult,
      },
      THR: { qty: thrEgg, multiplier: thrMultiplier, value: thrResult },
      MSPY: { qty: mspyVal, multiplier: mspyMultiplier, value: mspyResult },
      Total: { qty: 0, multiplier: 0, value: total },
    };
  }, [additionalMapped, mappedData, mainFormData]);

  console.log("additionalCalculated:", additionalCalculated);

  const additionalCalculatedArray = useMemo(() => {
    return Object.entries(additionalCalculated).map(([label, data]) => ({
      label,
      ...data,
    }));
  }, [additionalCalculated]);

  return (
    <div className="bg-black border border-gray-600 rounded-lg p-4">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-lg font-semibold text-white">Voucher Table</h2>
          <p className="text-sm text-slate-400">
            Editable rates map from user data with fallback to defaults.
          </p>
        </div>
        {isEditMode ? (
          <button
            type="button"
            onClick={handleSave}
            className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
          >
            Save
          </button>
        ) : (
          <button
            type="button"
            onClick={startEditing}
            className="rounded-xl bg-slate-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-600"
          >
            Edit
          </button>
        )}
      </div>
      {/* current date if date is there then show the date or else show Month/Year string */}
      <div className="mb-4 flex justify-center sm:justify-center">
        <div className="rounded-lg border border-slate-700 bg-slate-800 px-4 py-2 text-sm font-medium text-slate-200">
          {dateData.month && dateData.year
            ? `${dateData.month} ${dateData.year}`
            : "Month - Year"}
        </div>
      </div>

      <div className="overflow-x-auto ">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="border-b border-slate-700 bg-slate-800">
              <th className="border border-slate-700 px-4 py-2 text-center font-semibold text-slate-200">
                Food Stuff
              </th>
              <th className="border border-slate-700 px-4 py-2 text-center font-semibold text-slate-200">
                Total quantity supplied during the month
              </th>
              <th className="border border-slate-700 px-4 py-2 text-center font-semibold text-slate-200">
                Rate/Kg
              </th>
              <th className="border border-slate-700 px-4 py-2 text-center font-semibold text-slate-200">
                Total Cost of food stuff supplied
              </th>
            </tr>
          </thead>
          <tbody>
            {finalRows.map((row, index) => (
              <tr
                key={`${row.id}-${row.name}`}
                className="border-b border-slate-700 bg-slate-900 hover:bg-slate-800"
              >
                <td className="border border-slate-700 px-4 py-2 text-center text-white">
                  {row.name}
                </td>
                <td className="border border-slate-700 px-4 py-2 text-center text-slate-400">
                  {row.name.toLowerCase().trim() === "grand total"
                    ? typeof row.col2 === "number"
                      ? `(${children} + ${pregnant} + ${lactating}) x ${MULTIPLIER} = ${row.col2.toFixed(2)}`
                      : "-"
                    : typeof row.col2 === "number"
                      ? row.col2.toFixed(2)
                      : row.col2 || "-"}
                </td>
                <td className="border border-slate-700 px-4 py-2 text-center text-white">
                  {isEditMode ? (
                    <input
                      type="number"
                      value={editableRates[index]?.rate ?? row.rate}
                      onChange={(event) =>
                        handleRateChange(index, event.target.value)
                      }
                      className="mx-auto w-24 rounded-xl bg-slate-800 border border-slate-700 px-2 py-1 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                      min="0"
                      step="0.01"
                    />
                  ) : (
                    row.rate
                  )}
                </td>
                <td className="border border-slate-700 px-4 py-2 text-center text-slate-400">
                  {typeof row.col4 === "number"
                    ? row.col4.toFixed(2)
                    : row.col4}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <table className="w-full border-collapse text-sm mt-6 mx-auto">
          <tbody>
            {tableData.map((item, index) => (
              <tr
                key={index}
                className={`${item.label === "Total" ? "border-t border-slate-700 " : "bg-slate-900"} hover:bg-slate-800`}
              >
                <td className="px-4 py-2 text-center text-white">
                  {item.label}
                </td>
                <td className="px-4 py-2 text-center text-slate-400">
                  {item.value}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <table className="w-full border-collapse text-sm mt-6 mx-auto">
          <tbody>
            {additionalCalculatedArray.map((item, index) => (
              <tr
                key={index}
                className={`${item.label === "Total" ? "border-t border-slate-700" : "bg-slate-900"} hover:bg-slate-800`}
              >
                <td className="px-4 py-2 text-center text-white">
                  {item.label}
                </td>
                <td className="px-4 py-2 text-center text-slate-400">
                  {item.label === "Total" ? (
                    <>{item.value}</>
                  ) : item.label === "MSPY" ? (
                    <>
                      {item.qty} x 16 = {item.qty * 16} x {item.multiplier} ={" "}
                      {item.value}
                    </>
                  ) : (
                    <>
                      {item.qty} x {item.multiplier} = {item.value}
                    </>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
