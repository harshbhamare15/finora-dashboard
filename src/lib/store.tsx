"use client";
import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { Category, Goal, Tx } from "@/types";
import { OPENING, categoryColors, seedGoals, seedTx } from "./data";

interface Store {
  txs: Tx[];
  goals: Goal[];
  name: string;
  stats: { balance: number; income: number; expenses: number; savings: number };
  categories: Category[];
  addTx: (t: {
    name: string;
    category: string;
    amount: number;
    type: "income" | "expense";
  }) => void;
  deleteTx: (id: number) => void;
  addGoal: (name: string, target: number) => void;
  addToGoal: (id: number, amt: number) => void;
  deleteGoal: (id: number) => void;
  setName: (n: string) => void;
  reset: () => void;
}
const Ctx = createContext<Store | null>(null);
const KEY = "finora:v2";

export function StoreProvider({ children }: { children: ReactNode }) {
  const [txs, setTxs] = useState<Tx[]>(seedTx);
  const [goals, setGoals] = useState<Goal[]>(seedGoals);
  const [name, setName] = useState("Aarav");
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const d = JSON.parse(localStorage.getItem(KEY) || "null");
      if (d) {
        setTxs(d.txs);
        setGoals(d.goals);
        setName(d.name);
      }
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready)
      try {
        localStorage.setItem(KEY, JSON.stringify({ txs, goals, name }));
      } catch {}
  }, [txs, goals, name, ready]);

  const stats = useMemo(() => {
    const income = txs
      .filter((t) => t.type === "income")
      .reduce((s, t) => s + t.amount, 0);
    const expenses = txs
      .filter((t) => t.type === "expense")
      .reduce((s, t) => s + t.amount, 0);
    return {
      income,
      expenses,
      savings: income - expenses,
      balance: OPENING + income - expenses,
    };
  }, [txs]);
  const categories = useMemo<Category[]>(() => {
    const m: Record<string, number> = {};
    txs
      .filter((t) => t.type === "expense")
      .forEach((t) => (m[t.category] = (m[t.category] || 0) + t.amount));
    return Object.entries(m)
      .map(([n, value]) => ({
        name: n,
        value: Math.round(value * 100) / 100,
        color: categoryColors[n] || "#64748b",
      }))
      .sort((a, b) => b.value - a.value);
  }, [txs]);

  const value: Store = {
    txs,
    goals,
    name,
    stats,
    categories,
    addTx: (t) =>
      setTxs((p) => [
        ...p,
        {
          ...t,
          id: Date.now(),
          date: new Date().toLocaleDateString("en-US", {
            month: "short",
            day: "2-digit",
            year: "numeric",
          }),
        },
      ]),
    deleteTx: (id) => setTxs((p) => p.filter((t) => t.id !== id)),
    addGoal: (n, target) =>
      setGoals((p) => [...p, { id: Date.now(), name: n, saved: 0, target }]),
    addToGoal: (id, amt) =>
      setGoals((p) =>
        p.map((g) =>
          g.id === id ? { ...g, saved: Math.min(g.target, g.saved + amt) } : g,
        ),
      ),
    deleteGoal: (id) => setGoals((p) => p.filter((g) => g.id !== id)),
    setName,
    reset: () => {
      setTxs(seedTx);
      setGoals(seedGoals);
      setName("Aarav");
    },
  };
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
export const useStore = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("StoreProvider missing");
  return c;
};
