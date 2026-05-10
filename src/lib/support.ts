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

// export const getValue = (
//   label: string,
//   mappedData: { label: string; total_amount: number }[],
// ) => {
//   const item = mappedData.find(
//     (d) => d.label.toLowerCase() === label.toLowerCase(),
//   );
//   return item ? item.total_amount : 0;
// };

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
