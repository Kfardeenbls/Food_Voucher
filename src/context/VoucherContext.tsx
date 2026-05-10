"use client";

import { createContext, useContext, useState, type ReactNode } from "react";
import type {
  AdditionalCostData,
  DateData,
  FinalVoucherItem,
  MainCostData,
  MainFormData,
  VoucherItem,
} from "../lib/types";
import { getFieldName, mapLabelToName } from "../lib/calculations";
import { DEFAULT_FOODCALC } from "../lib/defaultItems";

// Utility function to create unique IDs for dynamic fields and items
const createId = () =>
  typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;

// Creates a new dynamic field with unique ID
// Prioritizes main form field mapping → food items → fallback to "test"
const createField = (label: string, value = "") => {
  // First try to map special form field labels
  const mappedName = mapLabelToName(label);

  // If no special form mapping found, try food item mapping
  const finalName =
    mappedName === "test" ? getFieldName(label, DEFAULT_FOODCALC) : mappedName;

  return {
    id: createId(),
    label,
    value,
    name: finalName,
  };
};

// Defines the shape of the voucher context value, including all state and setters
type VoucherContextValue = {
  items: VoucherItem[];
  setItems: React.Dispatch<React.SetStateAction<VoucherItem[]>>;
  dateData: DateData;
  setDateData: React.Dispatch<React.SetStateAction<DateData>>;
  mainFormData: MainFormData;
  setMainFormData: React.Dispatch<React.SetStateAction<MainFormData>>;
  mainCostData: MainCostData;
  setMainCostData: React.Dispatch<React.SetStateAction<MainCostData>>;
  additionalCostData: AdditionalCostData;
  setAdditionalCostData: React.Dispatch<
    React.SetStateAction<AdditionalCostData>
  >;
  mode: "existing" | "new" | null;
  setMode: React.Dispatch<React.SetStateAction<"existing" | "new" | null>>;
  finalVoucherTableData: FinalVoucherItem[];
  setFinalVoucherTableData: React.Dispatch<
    React.SetStateAction<FinalVoucherItem[]>
  >;
};

const VoucherContext = createContext<VoucherContextValue | undefined>(
  undefined,
);

// Initializes all voucher state with default dynamic fields
export function VoucherProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<VoucherItem[]>([]);
  const [dateData, setDateData] = useState<DateData>({ month: "", year: "" });
  const [mainFormData, setMainFormData] = useState<MainFormData>([
    createField("Total pre-school children in dal days"),
    createField("Total pre-school children in soya days"),
    createField("Total pre-school children present end of month"),
    createField("Total children (6 month - 3 years)"),
    createField("Total Pregnant women"),
    createField("Total Lactating women"),
    createField("Total Kishori"),
  ]);
  const [mainCostData, setMainCostData] = useState<MainCostData>([
    createField("Hot cook meal"),
    createField("THR"),
    createField("Snacks"),
  ]);
  const [additionalCostData, setAdditionalCostData] =
    useState<AdditionalCostData>([
      createField("Hot cook meal"),
      createField("THR"),
      createField("MSPY"),
    ]);
  const [mode, setMode] = useState<"existing" | "new" | null>(null);
  const [finalVoucherTableData, setFinalVoucherTableData] = useState<
    FinalVoucherItem[]
  >([]);

  return (
    <VoucherContext.Provider
      value={{
        items,
        setItems,
        dateData,
        setDateData,
        mainFormData,
        setMainFormData,
        mainCostData,
        setMainCostData,
        additionalCostData,
        setAdditionalCostData,
        mode,
        setMode,
        finalVoucherTableData,
        setFinalVoucherTableData,
      }}
    >
      {children}
    </VoucherContext.Provider>
  );
}
// Provides access to global voucher state and setters, with error handling for missing provider
export function useVoucher() {
  const context = useContext(VoucherContext);
  if (!context) {
    throw new Error("useVoucher must be used within a VoucherProvider");
  }
  return context;
}
