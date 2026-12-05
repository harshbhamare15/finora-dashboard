import { Goal, Period, Tx } from "@/types";

export const OPENING = 253118;
export const PREV = {
  balance: 270000,
  income: 82000,
  expenses: 43500,
  savings: 38500,
};
export const categoryColors: Record<string, string> = {
  Housing: "#19c37d",
  Shopping: "#3b82f6",
  Food: "#f59e0b",
  Transport: "#a855f7",
  Others: "#64748b",
};

export const seedTx: Tx[] = [
  {
    id: 9,
    name: "Groceries & Dining",
    category: "Food",
    date: "Dec 01, 2026",
    amount: 6200,
    type: "expense",
  },
  {
    id: 10,
    name: "Clothing & Gadgets",
    category: "Shopping",
    date: "Dec 01, 2026",
    amount: 5800,
    type: "expense",
  },
  {
    id: 11,
    name: "Fuel & Metro Pass",
    category: "Transport",
    date: "Dec 01, 2026",
    amount: 2900,
    type: "expense",
  },
  {
    id: 12,
    name: "Utilities & Misc",
    category: "Others",
    date: "Dec 01, 2026",
    amount: 3100,
    type: "expense",
  },
  {
    id: 1,
    name: "Salary – Acme Corp",
    category: "Income",
    date: "Dec 01, 2026",
    amount: 65000,
    type: "income",
  },
  {
    id: 2,
    name: "Apartment Rent",
    category: "Housing",
    date: "Dec 02, 2026",
    amount: 18000,
    type: "expense",
  },
  {
    id: 3,
    name: "Amazon Purchase",
    category: "Shopping",
    date: "Dec 03, 2026",
    amount: 3499,
    type: "expense",
  },
  {
    id: 4,
    name: "Freelance Project",
    category: "Income",
    date: "Dec 03, 2026",
    amount: 15000,
    type: "income",
  },
  {
    id: 5,
    name: "Swiggy Dinner",
    category: "Food",
    date: "Dec 04, 2026",
    amount: 650,
    type: "expense",
  },
  {
    id: 6,
    name: "Uber Ride",
    category: "Transport",
    date: "Dec 04, 2026",
    amount: 320,
    type: "expense",
  },
  {
    id: 7,
    name: "Dividend Payout",
    category: "Income",
    date: "Dec 05, 2026",
    amount: 8000,
    type: "income",
  },
  {
    id: 8,
    name: "Netflix & Spotify",
    category: "Others",
    date: "Dec 05, 2026",
    amount: 649,
    type: "expense",
  },
];

const m = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];
const vals = [
  180000, 190000, 186000, 210000, 225000, 218000, 240000, 255000, 248000,
  270000, 285000, 300000,
];
const all = m.map((month, i) => ({ month, balance: vals[i] }));
export const balanceByPeriod: Record<
  Period,
  { month: string; balance: number }[]
> = { "3M": all.slice(-3), "6M": all.slice(-6), "1Y": all };

export const seedGoals: Goal[] = [
  { id: 1, name: "Emergency Fund", saved: 120000, target: 150000 },
  { id: 2, name: "Europe Trip", saved: 60000, target: 200000 },
  { id: 3, name: "New Laptop", saved: 55000, target: 80000 },
];
