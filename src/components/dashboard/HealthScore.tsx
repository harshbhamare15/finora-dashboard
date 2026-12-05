"use client";
import { motion } from "framer-motion";
import { Lightbulb } from "lucide-react";
import { useStore } from "@/lib/store";

const clamp = (n: number) => Math.max(0, Math.min(100, n));
export default function HealthScore() {
  const { stats: STATS, goals } = useStore();
  const savRate = Math.max(0, STATS.savings) / (STATS.income || 1),
    expRatio = STATS.expenses / (STATS.income || 1);
  const goalPct =
    (goals.reduce((s, g) => s + g.saved, 0) /
      Math.max(
        1,
        goals.reduce((s, g) => s + g.target, 0),
      )) *
    100;
  const parts = [
    { label: "Savings rate", score: clamp((savRate / 0.2) * 100), w: 0.35 },
    {
      label: "Expense control",
      score: clamp(100 - Math.max(0, expRatio - 0.3) * 250),
      w: 0.25,
    },
    {
      label: "Emergency fund",
      score: clamp((STATS.balance / ((STATS.expenses || 1) * 6)) * 100),
      w: 0.2,
    },
    { label: "Goal progress", score: clamp(goalPct), w: 0.2 },
  ];
  const score = Math.round(parts.reduce((s, p) => s + p.score * p.w, 0));
  const label =
    score >= 85
      ? "Excellent"
      : score >= 70
        ? "Good"
        : score >= 50
          ? "Fair"
          : "Needs work";
  const C = 2 * Math.PI * 52,
    weakest = [...parts].sort((a, b) => a.score - b.score)[0];
  return (
    <div className="bg-surface border border-white/5 rounded-2xl p-5">
      <h3 className="font-semibold mb-3">Financial Health Score</h3>
      <div className="flex items-center gap-5">
        <div className="relative h-32 w-32 shrink-0">
          <svg viewBox="0 0 120 120" className="-rotate-90">
            <circle
              cx="60"
              cy="60"
              r="52"
              stroke="#ffffff10"
              strokeWidth="10"
              fill="none"
            />
            <motion.circle
              cx="60"
              cy="60"
              r="52"
              stroke="#19c37d"
              strokeWidth="10"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={C}
              initial={{ strokeDashoffset: C }}
              animate={{ strokeDashoffset: C * (1 - score / 100) }}
              transition={{ duration: 1.2 }}
            />
          </svg>
          <div className="absolute inset-0 grid place-items-center text-center">
            <div>
              <p className="text-3xl font-bold">{score}</p>
              <p className="text-[11px] text-accent">{label}</p>
            </div>
          </div>
        </div>
        <div className="flex-1 space-y-2">
          {parts.map((p) => (
            <div key={p.label}>
              <div className="flex justify-between text-xs text-gray-400">
                <span>{p.label}</span>
                <span>{Math.round(p.score)}</span>
              </div>
              <div className="h-1.5 rounded bg-white/10">
                <motion.div
                  className="h-full rounded bg-accent"
                  initial={{ width: 0 }}
                  animate={{ width: `${p.score}%` }}
                  transition={{ duration: 1 }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="mt-4 flex gap-2 rounded-xl bg-accent/10 p-3 text-xs text-gray-300">
        <Lightbulb size={15} className="text-accent shrink-0" />
        Tip: improve your “{weakest.label}” to lift your score fastest.
      </div>
    </div>
  );
}
