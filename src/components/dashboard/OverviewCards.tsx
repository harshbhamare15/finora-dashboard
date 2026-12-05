"use client";
import { motion } from "framer-motion";
import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { PREV } from "@/lib/data";
import { useStore } from "@/lib/store";
import { money, cn } from "@/lib/utils";

export default function OverviewCards() {
  const { stats } = useStore();
  const cards = [
    {
      label: "Total Balance",
      value: stats.balance,
      icon: Wallet,
      prev: PREV.balance,
    },
    {
      label: "Total Income",
      value: stats.income,
      icon: TrendingUp,
      prev: PREV.income,
    },
    {
      label: "Total Expenses",
      value: stats.expenses,
      icon: TrendingDown,
      prev: PREV.expenses,
    },
    {
      label: "Total Savings",
      value: stats.savings,
      icon: PiggyBank,
      prev: PREV.savings,
    },
  ];
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {cards.map((c, i) => {
        const change = ((c.value - c.prev) / c.prev) * 100,
          up = change >= 0,
          good = c.label === "Total Expenses" ? !up : up;
        return (
          <motion.div
            key={c.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            whileHover={{ y: -4 }}
            className="bg-surface border border-white/5 hover:border-accent/30 rounded-2xl p-5 transition-colors"
          >
            <div className="flex justify-between items-start">
              <div className="h-11 w-11 rounded-xl bg-accent/15 text-accent grid place-items-center">
                <c.icon size={20} />
              </div>
              <span
                className={cn(
                  "flex items-center text-xs font-medium rounded-full px-2 py-1",
                  good
                    ? "bg-accent/15 text-accent"
                    : "bg-red-500/15 text-red-400",
                )}
              >
                {up ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                {Math.abs(change).toFixed(1)}%
              </span>
            </div>
            <p className="text-sm text-gray-400 mt-4">{c.label}</p>
            <p className="text-2xl font-bold mt-1">{money(c.value)}</p>
            <p className="text-xs text-gray-500 mt-2">
              vs {money(c.prev, 0)} last month
            </p>
          </motion.div>
        );
      })}
    </div>
  );
}
