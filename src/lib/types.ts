export interface FoodItem {
  id: string;
  name: string;
  rate: number;
}

export interface foodcalc {
  id: string;
  item: string;
  gm: number;
}

export interface VoucherItem {
  id: string;
  name: string;
  quantity: number;
  rate: number;
  total: number;
}

export interface DateData {
  month: string;
  year: string;
}

export interface DynamicField {
  id: string;
  label: string;
  name: string;
  value: string;
}

export type MainFormData = DynamicField[];
export type MainCostData = DynamicField[];
export type AdditionalCostData = DynamicField[];

export interface AdditionalMappedItem {
  label: string;
  value: number;
}

export interface FinalVoucherItem {
  id: string | number;
  label: string;
  quantity: number | "-";
  rate: number | "-";
  total_amount: number | "-";
}

export interface VoucherMeta {
  title: string;
  description: string;
  date: string;
  totalAmount: number;
}

export type FinalAdditionalCostItem = {
  label: string;
  value: number;
};
