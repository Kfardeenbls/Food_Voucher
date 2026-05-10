"use client";

import {
  useState,
  type DragEvent,
  type Dispatch,
  type SetStateAction,
} from "react";

import type { DynamicField } from "@/lib/types";
import { DEFAULT_FOODCALC } from "@/lib/defaultItems";
import { getFieldName, mapLabelToName } from "@/lib/calculations";
import { useVoucher } from "@/context/VoucherContext";

const createId = () =>
  typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const YEARS = ["2024", "2025", "2026", "2027", "2028"];

const inputClass =
  "w-full rounded-xl bg-slate-800 text-white border border-slate-600 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500";

type FieldSection = "main" | "additionalCost";

export default function FormSections() {
  const {
    dateData,
    setDateData,
    mainFormData,
    setMainFormData,
    additionalCostData,
    setAdditionalCostData,
    setItems,
  } = useVoucher();
  const [activeSection, setActiveSection] = useState<
    "date" | FieldSection | null
  >(null);
  const [savedSection, setSavedSection] = useState<string | null>(null);
  const [dragSection, setDragSection] = useState<FieldSection | null>(null);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  // Helper to update field name from label
  // Prioritizes form field mapping → food items → fallback to "test"
  const updateFieldName = (label: string, existingName?: string): string => {
    const mappedName = mapLabelToName(label, existingName);
    return mappedName === "test"
      ? getFieldName(label, DEFAULT_FOODCALC)
      : mappedName;
  };

  // Local state for form inputs - edits happen here until submit
  // This prevents direct context mutations while typing, ensuring data integrity
  const syncField = (field: DynamicField) => ({
    ...field,
    name: updateFieldName(field.label, field.name),
  });

  const [localMainFormData, setLocalMainFormData] = useState<DynamicField[]>(
    () => mainFormData.map(syncField),
  );
  const [localAdditionalCostData, setLocalAdditionalCostData] = useState<
    DynamicField[]
  >(() => additionalCostData.map(syncField));

  const toggleSection = (section: "date" | FieldSection) => {
    setActiveSection((current) => (current === section ? null : section));
  };

  console.log(
    "Rendering FormSections with localMainFormData:",
    localMainFormData,
  );

  const reorderSection = (
    section: FieldSection,
    fromIndex: number,
    toIndex: number,
  ) => {
    // Reorders items in a dynamic field array immutably during drag operations
    const moveItem = (data: DynamicField[]) => {
      const updated = [...data];
      const [moved] = updated.splice(fromIndex, 1);
      const targetIndex = fromIndex < toIndex ? toIndex - 1 : toIndex;
      updated.splice(targetIndex, 0, moved);
      return updated;
    };

    if (section === "main") {
      setLocalMainFormData(moveItem(localMainFormData));
    }
    if (section === "additionalCost") {
      setLocalAdditionalCostData(moveItem(localAdditionalCostData));
    }
  };

  const handleDragStart =
    (section: FieldSection, index: number) =>
    (event: DragEvent<HTMLDivElement>) => {
      setDragSection(section);
      setDraggedIndex(index);
      event.dataTransfer.effectAllowed = "move";
      event.dataTransfer.setData("text/plain", index.toString());
    };

  const handleDragOver =
    (section: FieldSection, index: number) =>
    (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      if (dragSection === section) {
        setDragOverIndex(index);
      }
    };

  const handleDrop =
    (section: FieldSection, index: number) =>
    (event: DragEvent<HTMLDivElement>) => {
      event.preventDefault();
      if (dragSection !== section || draggedIndex === null) {
        setDragSection(null);
        setDraggedIndex(null);
        setDragOverIndex(null);
        return;
      }

      if (draggedIndex !== index) {
        reorderSection(section, draggedIndex, index);
      }

      setDragSection(null);
      setDraggedIndex(null);
      setDragOverIndex(null);
    };

  const handleDragEnd = () => {
    setDragSection(null);
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const renderDynamicFieldRow = (
    field: DynamicField,
    index: number,
    section: FieldSection,
    data: DynamicField[],
    setData: Dispatch<SetStateAction<DynamicField[]>>,
  ) => {
    const isDragging = dragSection === section && draggedIndex === index;
    const isDragOver = dragSection === section && dragOverIndex === index;

    const rowClass = `flex gap-2 items-end rounded-2xl border border-slate-700 p-3 transition ${
      isDragging ? "opacity-70 bg-slate-700" : "bg-slate-800"
    } ${isDragOver ? "ring-2 ring-blue-500" : ""}`;

    return (
      <div
        key={field.id}
        draggable
        onDragStart={handleDragStart(section, index)}
        onDragOver={handleDragOver(section, index)}
        onDrop={handleDrop(section, index)}
        onDragEnd={handleDragEnd}
        className={rowClass}
      >
        <span className="cursor-grab text-slate-400 hover:text-white select-none text-xl">
          ≡
        </span>
        <div className="flex-1">
          <label className="space-y-2 text-slate-200">
            <span className="text-sm text-slate-400">Label</span>
            <input
              type="text"
              value={field.label}
              onChange={(event) => {
                const newLabel = event.target.value;
                // Updates a specific field's label and derives name from label
                // Prioritizes form field mapping, then food items, then fallback
                setData(
                  data.map((item, i) =>
                    i === index
                      ? {
                          ...item,
                          label: newLabel,
                          name: updateFieldName(newLabel),
                        }
                      : item,
                  ),
                );
              }}
              className={inputClass}
              placeholder="Field label"
            />
          </label>
        </div>
        <div className="flex-1">
          <label className="space-y-2 text-slate-200">
            <span className="text-sm text-slate-400">Value</span>
            <input
              type="text"
              value={field.value}
              onChange={(event) => {
                // Updates a specific field's value in dynamic form array immutably
                // Uses local state to avoid direct context mutations during editing
                setData(
                  data.map((item, i) =>
                    i === index ? { ...item, value: event.target.value } : item,
                  ),
                );
              }}
              className={inputClass}
              placeholder="Enter value"
            />
          </label>
        </div>
        <button
          type="button"
          onClick={() => {
            setData(data.filter((_, i) => i !== index));
          }}
          className="text-red-400 hover:text-red-600 transition pb-2 font-bold text-lg"
          title="Delete field"
        >
          ✕
        </button>
      </div>
    );
  };

  const renderSection = (
    title: string,
    section: FieldSection,
    data: DynamicField[],
    setData: React.Dispatch<React.SetStateAction<DynamicField[]>>,
  ) => (
    <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 space-y-4">
      <div
        className="text-lg font-semibold text-slate-100 cursor-pointer flex justify-between items-center"
        onClick={() => toggleSection(section)}
      >
        <span>{title}</span>
        <span className="text-slate-400">
          {activeSection === section ? "–" : "+"}
        </span>
      </div>
      {activeSection === section && (
        <div className="mt-4 space-y-4">
          {data.map((field, index) =>
            renderDynamicFieldRow(field, index, section, data, setData),
          )}
          <button
            type="button"
            onClick={() =>
              // Adds a new empty field to allow user customization of dynamic forms
              setData([
                ...data,
                {
                  id: createId(),
                  label: "",
                  value: "",
                  name: "test",
                },
              ])
            }
            className="w-full bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg transition text-sm font-medium mt-4"
          >
            + Add Field
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-4 mb-8">
      <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 space-y-4">
        <div
          className="text-lg font-semibold text-slate-100 cursor-pointer flex justify-between items-center"
          onClick={() => toggleSection("date")}
        >
          <span>Date Form</span>
          <span className="text-slate-400">
            {activeSection === "date" ? "–" : "+"}
          </span>
        </div>

        {activeSection === "date" && (
          <div className="mt-4 space-y-4" onClick={(e) => e.stopPropagation()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <label className="space-y-2 text-slate-200">
                <span className="text-sm text-slate-400">Month</span>
                <select
                  value={dateData.month}
                  onChange={(event) =>
                    setDateData({ ...dateData, month: event.target.value })
                  }
                  className={inputClass}
                >
                  <option value="" disabled>
                    Select month
                  </option>
                  {MONTHS.map((month) => (
                    <option key={month} value={month}>
                      {month}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-2 text-slate-200">
                <span className="text-sm text-slate-400">Year</span>
                <select
                  value={dateData.year}
                  onChange={(event) =>
                    setDateData({ ...dateData, year: event.target.value })
                  }
                  className={inputClass}
                >
                  <option value="" disabled>
                    Select year
                  </option>
                  {YEARS.map((year) => (
                    <option key={year} value={year}>
                      {year}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setDateData({ ...dateData });
                  setSavedSection("date");
                  setTimeout(() => setSavedSection(null), 2000);
                }}
                className="mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl"
              >
                Save Date
              </button>
            </div>
            {savedSection === "date" && (
              <p className="text-green-400 text-sm mt-2">Saved successfully</p>
            )}
          </div>
        )}
      </div>

      <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 space-y-4">
        <div
          className="text-lg font-semibold text-slate-100 cursor-pointer flex justify-between items-center"
          onClick={() => toggleSection("main")}
        >
          <span>Main Input Form</span>
          <span className="text-slate-400">
            {activeSection === "main" ? "–" : "+"}
          </span>
        </div>
        {activeSection === "main" && (
          <div className="mt-4 space-y-4">
            {localMainFormData.map((field, index) =>
              renderDynamicFieldRow(
                field,
                index,
                "main",
                localMainFormData,
                setLocalMainFormData,
              ),
            )}
            <button
              type="button"
              onClick={() =>
                setLocalMainFormData([
                  ...localMainFormData,
                  {
                    id: createId(),
                    label: "",
                    value: "",
                    name: "test",
                  },
                ])
              }
              className="w-full bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg transition text-sm font-medium mt-4"
            >
              + Add Field
            </button>
            <button
              type="button"
              onClick={() => {
                setMainFormData(localMainFormData);
                setSavedSection("main");
                setTimeout(() => setSavedSection(null), 2000);
              }}
              className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl"
            >
              Save Main Data
            </button>
            {savedSection === "main" && (
              <p className="text-green-400 text-sm mt-2">Saved successfully</p>
            )}
          </div>
        )}
      </div>

      <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700 space-y-4">
        <div
          className="text-lg font-semibold text-slate-100 cursor-pointer flex justify-between items-center"
          onClick={() => toggleSection("additionalCost")}
        >
          <span>Additional Cost Form</span>
          <span className="text-slate-400">
            {activeSection === "additionalCost" ? "–" : "+"}
          </span>
        </div>
        {activeSection === "additionalCost" && (
          <div className="mt-4 space-y-4">
            {localAdditionalCostData.map((field, index) =>
              renderDynamicFieldRow(
                field,
                index,
                "additionalCost",
                localAdditionalCostData,
                setLocalAdditionalCostData,
              ),
            )}
            <button
              type="button"
              onClick={() =>
                setLocalAdditionalCostData([
                  ...localAdditionalCostData,
                  {
                    id: createId(),
                    label: "",
                    value: "",
                    name: "test",
                  },
                ])
              }
              className="w-full bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg transition text-sm font-medium mt-4"
            >
              + Add Field
            </button>
            <button
              type="button"
              onClick={() => {
                setAdditionalCostData(localAdditionalCostData);
                setSavedSection("additional");
                setTimeout(() => setSavedSection(null), 2000);
              }}
              className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-xl"
            >
              Save Additional Data
            </button>
            {savedSection === "additional" && (
              <p className="text-green-400 text-sm mt-2">Saved successfully</p>
            )}
          </div>
        )}
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => {
            // Submit handler: converts local form data to voucher items and saves to context
            // Context is updated only on submit to ensure data consistency and prevent partial saves
            const allFields = [
              ...localMainFormData,
              ...localAdditionalCostData,
            ];
            const voucherItems = allFields.map((field) => ({
              id: createId(),
              name: field.label || "Unnamed Item",
              quantity: 1,
              rate: Number(field.value) || 0,
              total: Number(field.value) || 0,
            }));
            setItems(voucherItems);
            // Also save local data to context for validation
            setMainFormData(localMainFormData);
            setAdditionalCostData(localAdditionalCostData);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl transition font-medium"
        >
          Submit Items
        </button>
      </div>
    </div>
  );
}
