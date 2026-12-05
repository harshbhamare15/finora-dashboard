"use client";
import {
  ArrowDownLeft,
  ArrowUpRight,
  Briefcase,
  Home,
  ShoppingBag,
  Utensils,
  Car,
  Tv,
} from "lucide-react";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { useStore } from "@/lib/store";
import { cn, money } from "@/lib/utils";

const icons: Record<string, typeof Home> = {
  Income: Briefcase,
  Housing: Home,
  Shopping: ShoppingBag,
  Food: Utensils,
  Transport: Car,
  Others: Tv,
};

export default function RecentTransactions({
  query = "",
  limit,
  onSeeAll,
}: {
  query?: string;
  limit?: number;
  onSeeAll?: () => void;
}) {
  const { txs, deleteTx } = useStore();
  const [f, setF] = useState<"all" | "income" | "expense">("all");
  const q = query.toLowerCase();
  let list = txs
    .filter(
      (t) =>
        (f === "all" || t.type === f) &&
        (t.name.toLowerCase().includes(q) ||
          t.category.toLowerCase().includes(q)),
    )
    .reverse();
  if (limit) list = list.slice(0, limit);
  return (
    <div className="bg-surface border border-white/5 rounded-2xl p-5">
      <div className="flex justify-between items-center mb-3">
        <h3 className="font-semibold">
          {limit ? "Recent Transactions" : "All Transactions"}
        </h3>
        {!limit && (
          <div className="flex bg-bg rounded-lg p-1">
            {(["all", "income", "expense"] as const).map((x) => (
              <button
                key={x}
                onClick={() => setF(x)}
                className={cn(
                  "px-3 py-1 text-xs rounded-md capitalize",
                  f === x
                    ? "bg-accent text-black font-semibold"
                    : "text-gray-400",
                )}
              >
                {x}
              </button>
            ))}
          </div>
        )}
        {onSeeAll && (
          <button
            onClick={onSeeAll}
            className="text-xs text-accent hover:underline"
          >
            See all
          </button>
        )}
      </div>
      <div className="divide-y divide-white/5">
        {list.length === 0 && (
          <p className="text-sm text-gray-500 py-6 text-center">
            No transactions found.
          </p>
        )}
        {list.map((t) => {
          const Icon = icons[t.category] ?? Tv,
            inc = t.type === "income";
          return (
            <div key={t.id} className="flex items-center gap-3 py-3">
              <div
                className={cn(
                  "h-10 w-10 rounded-xl grid place-items-center",
                  inc ? "bg-accent/15 text-accent" : "bg-white/5 text-gray-300",
                )}
              >
                <Icon size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">{t.name}</p>
                <p className="text-xs text-gray-500">
                  {t.category} • {t.date}
                </p>
              </div>
              <div
                className={cn(
                  "flex items-center gap-1 text-sm font-semibold",
                  inc ? "text-accent" : "text-red-400",
                )}
              >
                {inc ? <ArrowDownLeft size={14} /> : <ArrowUpRight size={14} />}
                {inc ? "+" : "-"}
                {money(t.amount)}
              </div>
              {!limit && (
                <button
                  aria-label="Delete"
                  onClick={() => deleteTx(t.id)}
                  className="text-gray-600 hover:text-red-400 ml-1"
                >
                  <Trash2 size={14} />
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
