export type Unit =
  | "kg"
  | "gram"
  | "liter"
  | "packet"
  | "box"
  | "piece"
  | "bundle";

export type Lang = "te" | "en";

export interface GroceryItemDef {
  id: string;
  en: string;
  te: string;
  category: string;
  defaultUnit: Unit;
  step: number;
}

export interface SelectedItem {
  id: string;
  en: string;
  te: string;
  category: string;
  quantity: number;
  unit: Unit;
  remarks?: string;
  price?: number; // optional total amount (₹) for this item
  custom?: boolean;
}

/** User-defined extra detail (anything not covered by the standard fields). */
export interface CustomField {
  id: string;
  label: string;
  value: string;
}

export type ExportScope = "all" | "vegetables" | "groceries";

export interface WeddingList {
  id: string;
  // All details are optional — a cook can save just groceries.
  customerName?: string;
  brideName?: string;
  groomName?: string;
  functionName?: string;
  eventDate?: string; // ISO yyyy-mm-dd
  place?: string;
  mobile?: string;
  guests?: number;
  notes?: string;
  preparedBy?: string;
  customFields?: CustomField[];
  items: SelectedItem[];
  createdAt: string; // ISO datetime
  updatedAt: string; // ISO datetime
}
