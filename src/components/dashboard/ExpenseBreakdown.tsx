"use client";
import { useState } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer, Sector } from "recharts";
import { useStore } from "@/lib/store";
import { money } from "@/lib/utils";

export default function ExpenseBreakdown() {
  const { categories } = useStore();
  const [active, setActive] = useState<number | null>(null);
  const total = categories.reduce((s, c) => s + c.value, 0);
  const a = active !== null ? categories[active] : null;
  return (
    <div className="bg-surface border border-white/5 rounded-2xl p-5">
      <h3 className="font-semibold mb-2">Expense Breakdown</h3>
      <div className="relative h-52">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={categories}
              dataKey="value"
              innerRadius={62}
              outerRadius={85}
              paddingAngle={3}
              stroke="none"
              activeIndex={active ?? undefined}
              activeShape={(p: any) => (
                <Sector {...p} outerRadius={p.outerRadius + 6} />
              )}
              onMouseEnter={(_, i) => setActive(i)}
              onMouseLeave={() => setActive(null)}
            >
              {categories.map((c) => (
                <Cell key={c.name} fill={c.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute inset-0 grid place-items-center pointer-events-none text-center">
          <div>
            <p className="text-xs text-gray-500">
              {a ? a.name : "Total Expense"}
            </p>
            <p className="text-lg font-bold">{money(a ? a.value : total)}</p>
            {a && (
              <p className="text-xs" style={{ color: a.color }}>
                {((a.value / total) * 100).toFixed(1)}%
              </p>
            )}
          </div>
        </div>
      </div>
      <ul className="space-y-2 mt-3">
        {categories.map((c, i) => (
          <li
            key={c.name}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            className="flex items-center gap-2 text-sm rounded-lg px-2 py-1 hover:bg-white/5 cursor-default"
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ background: c.color }}
            />
            <span className="text-gray-300">{c.name}</span>
            <span className="ml-auto font-medium">{money(c.value)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
