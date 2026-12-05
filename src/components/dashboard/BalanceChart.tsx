"use client";
import { useState } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { balanceByPeriod } from "@/lib/data";
import { Period } from "@/types";
import { useStore } from "@/lib/store";
import { cn, compact, money } from "@/lib/utils";

export default function BalanceChart() {
  const { stats } = useStore();
  const [period, setPeriod] = useState<Period>("1Y");
  return (
    <div className="bg-surface border border-white/5 rounded-2xl p-5">
      <div className="flex justify-between items-center mb-4">
        <div>
          <h3 className="font-semibold">Balance Analytics</h3>
          <p className="text-xs text-gray-500">Monthly balance trend</p>
        </div>
        <div className="flex bg-bg rounded-lg p-1">
          {(["3M", "6M", "1Y"] as Period[]).map((p) => (
            <button
              key={p}
              onClick={() => setPeriod(p)}
              className={cn(
                "px-3 py-1 text-xs rounded-md transition",
                period === p
                  ? "bg-accent text-black font-semibold"
                  : "text-gray-400 hover:text-white",
              )}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={balanceByPeriod[period].map((d, i, a) =>
              i === a.length - 1
                ? { ...d, balance: Math.round(stats.balance) }
                : d,
            )}
          >
            <defs>
              <linearGradient id="bal" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#19c37d" stopOpacity={0.45} />
                <stop offset="100%" stopColor="#19c37d" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#ffffff0d" vertical={false} />
            <XAxis
              dataKey="month"
              stroke="#6b7280"
              fontSize={12}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#6b7280"
              fontSize={12}
              tickLine={false}
              axisLine={false}
              tickFormatter={compact}
              width={50}
            />
            <Tooltip
              formatter={(v: number) => [money(v), "Balance"]}
              contentStyle={{
                background: "#111714",
                border: "1px solid #19c37d55",
                borderRadius: 12,
              }}
            />
            <Area
              type="monotone"
              dataKey="balance"
              stroke="#19c37d"
              strokeWidth={2.5}
              fill="url(#bal)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
