import { AdditionalMappedItem, DynamicField } from "./types";

export const labelManager = (label: string): string => {
  const mapping: Record<string, string> = {
    name: "Name",
  };
  const lowerLabel = label.toLowerCase();
  for (const key in mapping) {
    if (lowerLabel.includes(key)) {
      return mapping[key];
    }
  }
  return "test";
};

type MappedItem = {
  label: string;
  total_amount: number;
};

export const getValue = (label: string, data: MappedItem[]): number => {
  const item = data.find((d) => d.label.toLowerCase() === label.toLowerCase());

  return item ? item.total_amount : 0;
};

export const getValueForAdditional = (
  label: string,
  data: AdditionalMappedItem[],
): number => {
  const item = data.find((d) => d.label.toLowerCase() === label.toLowerCase());

  return item ? item.value : 0;
};

// Transform DynamicField[] to AdditionalMappedItem[] with safe string-to-number conversion
export const convertToAdditionalMappedItems = (
  data: DynamicField[],
): AdditionalMappedItem[] => {
  return data.map((field) => ({
    label: field.label,
    value: Number(field.value) || 0,
  }));
};

export const MONTHS = [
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

const currentYear = new Date().getFullYear();

export const YEARS = Array.from({ length: 7 }, (_, i) =>
  String(currentYear - 3 + i),
);

export const inputClass =
  "w-full rounded-xl bg-slate-800 text-white border border-slate-600 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500";
