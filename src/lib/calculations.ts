import { VoucherItem, foodcalc } from "./types";

// Mapping of specific labels to internal names for calculation logic
// Maps label to internal name for calculation logic
// Uses case-insensitive matching
// Keeps existing name if no match
// Falls back to "test" safely
const LABEL_NAME_MAP: Record<string, string> = {
  "total pre-school children present end of month": "present",
  "total children (6 month - 3 years)": "children",
  "total pregnant women": "pregnant",
  "total lactating women": "lactating",
  "total kishori": "kishori",
  "Hot cook meal": "hc",
  THR: "thr",
  MSPY: "mspy",
};

// Helper to map label to internal name
export const mapLabelToName = (
  label: string,
  existingName?: string,
): string => {
  if (!label || label.trim() === "") return existingName || "test";

  const normalized = label.toLowerCase().trim();

  const match = Object.keys(LABEL_NAME_MAP).find((key) =>
    normalized.includes(key),
  );

  if (match) {
    return LABEL_NAME_MAP[match];
  }

  return existingName || "test";
};

export const calculateItemTotal = (rate: number, quantity: number): number => {
  return rate * quantity;
};

export const calculateGrandTotal = (items: VoucherItem[]): number => {
  return items.reduce((sum, item) => sum + item.total, 0);
};

// Assigns internal "name" for matching logic
// Uses label to detect food item
// Defaults to "test" if no match found
export const getFieldName = (label: string, foodCalc: foodcalc[]): string => {
  const lowerLabel = label.toLowerCase();
  const match = foodCalc.find((food) =>
    lowerLabel.includes(food.item.toLowerCase()),
  );
  return match ? match.item.toLowerCase() : "test";
};

/**
 * Takes user input first, matches with supported food items, applies gm multiplier.
 * Updates only valid rows, leaves others as "-".
 */
export const calculateFoodQuantities = (
  fields: { label: string; value: string }[],
  foodCalc: foodcalc[],
): Record<string, number> => {
  const result: Record<string, number> = {};

  // Loop through user fields FIRST
  fields.forEach((field) => {
    const label = field.label.toLowerCase();
    const value = Number(field.value);

    // Skip invalid input
    if (!value || Number.isNaN(value)) return;

    const matchedFood = foodCalc.find((food) =>
      label.includes(food.item.toLowerCase()),
    );

    if (matchedFood) {
      result[matchedFood.item.toLowerCase()] = value * matchedFood.gm;
    }
  });

  return result;
};

// Safe number conversion helper
function getSafeNumber(value: unknown): number | null {
  const num = Number(value);
  return isNaN(num) ? null : num;
}

// Get value by name from fields array
export function getValueByName(
  fields: { name: string; value: string; label: string }[],
  name: string,
): number | null {
  const normalizedName = name.toLowerCase().trim();
  const field = fields.find(
    (f) => f.name.toLowerCase().trim() === normalizedName,
  );
  const value = getSafeNumber(field?.value);
  return value ?? null;
}

// Improved column 2 calculation using name-based matching
// Uses normalized "name" for matching
// Ensures safe numeric operations
// Returns "-" when data is missing
// Prevents NaN and undefined errors
export const calculateColumn2 = (
  itemName: string,
  mainFormData: { name: string; value: string; label: string }[],
  DEFAULT_FOODCALC: foodcalc[],
): number | "-" => {
  const normalizedName = itemName.toLowerCase().trim();

  // Extract values using name-based lookup
  const dal = getValueByName(mainFormData, "dal");
  const soya = getValueByName(mainFormData, "soya");
  const totalPresent = getValueByName(mainFormData, "present");
  const children = getValueByName(mainFormData, "children");
  const pregnant = getValueByName(mainFormData, "pregnant");
  const lactating = getValueByName(mainFormData, "lactating");
  const thrEgg = getValueByName(mainFormData, "thregg") ?? 12;

  // Helper to get GM value from DEFAULT_FOODCALC by item name
  const getGM = (item: string): number | undefined =>
    DEFAULT_FOODCALC.find((f) => f.item.toLowerCase() === item.toLowerCase())
      ?.gm;

  switch (normalizedName) {
    case "dal":
      if (dal === null) return "-";
      return dal * (getGM("dal") ?? 0);

    case "soya":
      if (soya === null) return "-";
      return soya * (getGM("soya") ?? 0);

    case "egg":
      if (totalPresent === null) return "-";
      return totalPresent - ((dal ?? 0) + (soya ?? 0));

    case "oil":
    case "condiments":
    case "others/lemons":
      if (totalPresent === null) return "-";
      const gm = getGM(normalizedName);
      return gm !== undefined ? totalPresent * gm : "-";

    case "vegetables":
      return "-";

    case "total cost":
    case "morning snacks":
      return totalPresent !== null ? totalPresent : "-";

    case "grand total":
      if (children === null || pregnant === null || lactating === null)
        return "-";
      return (pregnant + lactating + children) * thrEgg;

    default:
      return "-";
  }
};

// // Additional column 2 calculation for hot cook meal, THR, MSPY
// export const calculateAdditional = (label: string, value: number): number | "-" => {
