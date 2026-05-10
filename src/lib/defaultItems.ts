import type { VoucherItem } from "./types";
import { calculateItemTotal } from "./calculations";
import { foodcalc } from "./types";

export const DEFAULT_ITEMS: VoucherItem[] = [
  {
    id: "1",
    name: "Dal",
    rate: 80,
    quantity: 1,
    total: calculateItemTotal(80, 1),
  },
  {
    id: "2",
    name: "Soya",
    rate: 70,
    quantity: 1,
    total: calculateItemTotal(70, 1),
  },
  {
    id: "3",
    name: "Egg",
    rate: 5.5,
    quantity: 1,
    total: calculateItemTotal(5.5, 1),
  },
  {
    id: "4",
    name: "Oil",
    rate: 100,
    quantity: 1,
    total: calculateItemTotal(100, 1),
  },
  {
    id: "5",
    name: "Condiments",
    rate: 0.32,
    quantity: 1,
    total: calculateItemTotal(0.32, 1),
  },
  {
    id: "6",
    name: "Others/lemons",
    rate: 0.1,
    quantity: 1,
    total: calculateItemTotal(0.1, 1),
  },
  {
    id: "7",
    name: "Vegetables",
    rate: 30,
    quantity: 1,
    total: calculateItemTotal(30, 1),
  },
  {
    id: "8",
    name: "Total Cost",
    rate: 6.46,
    quantity: 1,
    total: calculateItemTotal(6.46, 1),
  },
  {
    id: "9",
    name: "Morning Snacks",
    rate: 1.24,
    quantity: 1,
    total: calculateItemTotal(1.24, 1),
  },
  {
    id: "10",
    name: "Grand Total",
    rate: 5.5,
    quantity: 1,
    total: calculateItemTotal(5.5, 1),
  },
];

export const DEFAULT_FOODCALC: foodcalc[] = [
  {
    id: "1",
    item: "Dal",
    gm: 0.03,
  },
  {
    id: "2",
    item: "Soya",
    gm: 0.028,
  },
  {
    id: "3",
    item: "oil",
    gm: 0.003,
  },
  {
    id: "4",
    item: "condiments",
    gm: 1,
  },
  {
    id: "5",
    item: "Others/lemons",
    gm: 1,
  },
];
