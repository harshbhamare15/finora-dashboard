"use client";
import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Flag, RotateCcw, Sparkles } from "lucide-react";
import { BASELINE, SimInput, project } from "@/lib/projection";
import { compact, money } from "@/lib/utils";
import { useStore } from "@/lib/store";

const DEFAULT: SimInput = { saving: 15000, cut: 10, ret: 7, years: 10 };
const sliders: {
  key: keyof SimInput;
  label: string;
  min: number;
  max: number;
  step: number;
  fmt: (n: number) => string;
}[] = [
  {
    key: "saving",
    label: "Monthly saving",
    min: 0,
    max: 100000,
    step: 1000,
    fmt: (n) => money(n, 0),
  },
  {
    key: "cut",
    label: "Spending cut",
    min: 0,
    max: 40,
    step: 1,
    fmt: (n) => `${n}%`,
  },
  {
    key: "ret",
    label: "Investment return / yr",
    min: 0,
    max: 15,
    step: 0.5,
    fmt: (n) => `${n}%`,
  },
  {
    key: "years",
    label: "Time horizon",
    min: 1,
    max: 30,
    step: 1,
    fmt: (n) => `${n} yrs`,
  },
];
const when = (m: number) => {
  const d = new Date();
  d.setMonth(d.getMonth() + m);
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric" });
};

export default function FutureSimulator() {
  const [v, setV] = useState<SimInput>(DEFAULT);
  const { stats } = useStore();
  const r = useMemo(
    () => project(v, stats.balance, stats.expenses),
    [v, stats.balance, stats.expenses],
  );
  const gain = r.final - r.baseFinal;
  return (
    <div className="space-y-4">
      <div className="bg-surface border border-white/5 rounded-2xl p-5">
        <div className="flex justify-between items-start mb-5">
          <div className="flex gap-3 items-center">
            <div className="h-10 w-10 rounded-xl bg-accent/15 text-accent grid place-items-center">
              <Sparkles size={18} />
            </div>
            <div>
              <h3 className="font-semibold">Future Self Simulator</h3>
              <p className="text-xs text-gray-500">
                Change your habits, see your future net worth
              </p>
            </div>
          </div>
          <button
            onClick={() => setV(DEFAULT)}
            className="flex items-center gap-1 text-xs text-gray-400 hover:text-accent"
          >
            <RotateCcw size={13} />
            Reset
          </button>
        </div>
        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
          {sliders.map((s) => (
            <div key={s.key}>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">{s.label}</span>
                <span className="font-semibold text-accent">
                  {s.fmt(v[s.key])}
                </span>
              </div>
              <input
                type="range"
                className="w-full"
                min={s.min}
                max={s.max}
                step={s.step}
                value={v[s.key]}
                onChange={(e) =>
                  setV({ ...v, [s.key]: Number(e.target.value) })
                }
              />
            </div>
          ))}
        </div>
      </div>
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-surface border border-white/5 rounded-2xl p-5">
          <div className="flex flex-wrap justify-between gap-2 mb-3">
            <div>
              <p className="text-xs text-gray-500">
                Projected net worth in {v.years} years
              </p>
              <motion.p
                key={Math.round(r.final)}
                initial={{ opacity: 0.4, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-3xl font-bold text-accent"
              >
                {money(r.final, 0)}
              </motion.p>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500">vs current trajectory</p>
              <p
                className={`text-lg font-semibold ${gain >= 0 ? "text-accent" : "text-red-400"}`}
              >
                {gain >= 0 ? "+" : "-"}
                {money(Math.abs(gain), 0)}
              </p>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={r.data}>
                <defs>
                  <linearGradient id="plan" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#19c37d" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="#19c37d" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="#ffffff0d" vertical={false} />
                <XAxis
                  dataKey="year"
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
                  width={55}
                />
                <Tooltip
                  formatter={(val: number) => money(val, 0)}
                  contentStyle={{
                    background: "#111714",
                    border: "1px solid #19c37d55",
                    borderRadius: 12,
                  }}
                />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Area
                  name="Current trajectory"
                  type="monotone"
                  dataKey="baseline"
                  stroke="#6b7280"
                  strokeDasharray="5 5"
                  fill="none"
                  strokeWidth={2}
                />
                <Area
                  name="Your plan"
                  type="monotone"
                  dataKey="plan"
                  stroke="#19c37d"
                  strokeWidth={2.5}
                  fill="url(#plan)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <p className="text-[11px] text-gray-600 mt-2">
            Current trajectory assumes {money(BASELINE.saving, 0)}/month saved
            at {BASELINE.ret}% return. Illustrative projection, not financial
            advice.
          </p>
        </div>
        <div className="bg-surface border border-white/5 rounded-2xl p-5">
          <h3 className="font-semibold mb-3">Milestones</h3>
          <div className="space-y-3">
            <AnimatePresence initial={false}>
              {r.milestones.map((m) => (
                <motion.div
                  layout
                  key={m.target}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-3 rounded-xl bg-white/5 p-3"
                >
                  <Flag
                    size={16}
                    className={
                      m.months !== null ? "text-accent" : "text-gray-600"
                    }
                  />
                  <div className="flex-1">
                    <p className="text-sm font-medium">{money(m.target, 0)}</p>
                    <p className="text-xs text-gray-500">
                      {m.months === null
                        ? "Not reached in horizon"
                        : m.months === 0
                          ? "Already reached"
                          : `${when(m.months)} • in ${(m.months / 12).toFixed(1)} yrs`}
                    </p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
