export type View =
  | "overview"
  | "transactions"
  | "wallet"
  | "analytics"
  | "future"
  | "goals"
  | "cards"
  | "settings"
  | "help";
export interface Tx {
  id: number;
  name: string;
  category: string;
  date: string;
  amount: number;
  type: "income" | "expense";
}
export interface Category {
  name: string;
  value: number;
  color: string;
}
export type Period = "3M" | "6M" | "1Y";
export interface Goal {
  id: number;
  name: string;
  saved: number;
  target: number;
}
