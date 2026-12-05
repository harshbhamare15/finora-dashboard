"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronDown,
  Eye,
  EyeOff,
  FileText,
  Loader2,
  Plus,
  RotateCcw,
  Snowflake,
  Trash2,
} from "lucide-react";
import { exportPdf } from "@/lib/export";
import { useStore } from "@/lib/store";
import { cn, money } from "@/lib/utils";

const box = "bg-surface border border-white/5 rounded-2xl p-5";
const input =
  "bg-bg border border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-accent";

export function GoalsView() {
  const { goals, addGoal, addToGoal, deleteGoal } = useStore();
  const [n, setN] = useState("");
  const [t, setT] = useState("");
  return (
    <div className="space-y-4">
      <div className={cn(box, "flex flex-wrap gap-3")}>
        <input
          className={cn(input, "flex-1 min-w-40")}
          placeholder="Goal name"
          value={n}
          onChange={(e) => setN(e.target.value)}
        />
        <input
          className={cn(input, "w-36")}
          type="number"
          placeholder="Target ₹"
          value={t}
          onChange={(e) => setT(e.target.value)}
        />
        <button
          onClick={() => {
            if (n.trim() && +t > 0) {
              addGoal(n.trim(), +t);
              setN("");
              setT("");
            }
          }}
          className="flex items-center gap-1 bg-accent text-black font-semibold rounded-xl px-4 text-sm"
        >
          <Plus size={16} />
          Add goal
        </button>
      </div>
      {goals.length === 0 && (
        <p className="text-center text-gray-500 py-10">
          No goals yet. Add your first one above.
        </p>
      )}
      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
        {goals.map((g) => {
          const p = Math.round((g.saved / g.target) * 100);
          return (
            <div key={g.id} className={box}>
              <div className="flex justify-between">
                <p className="font-semibold">{g.name}</p>
                <button
                  onClick={() => deleteGoal(g.id)}
                  className="text-gray-600 hover:text-red-400"
                >
                  <Trash2 size={15} />
                </button>
              </div>
              <p className="text-sm text-gray-400 mt-1">
                {money(g.saved, 0)} / {money(g.target, 0)}
              </p>
              <div className="h-2 rounded bg-white/10 mt-4">
                <motion.div
                  className="h-full rounded bg-accent"
                  animate={{ width: `${p}%` }}
                />
              </div>
              <p className="text-xs text-accent mt-2">
                {p >= 100 ? "🎉 Goal reached!" : `${p}% complete`}
              </p>
              <div className="flex gap-2 mt-3">
                {[1000, 5000].map((a) => (
                  <button
                    key={a}
                    onClick={() => addToGoal(g.id, a)}
                    className="text-xs rounded-lg bg-white/5 hover:bg-accent/20 hover:text-accent px-3 py-1.5"
                  >
                    +₹{a.toLocaleString("en-IN")}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function WalletView() {
  const { stats } = useStore();
  const acc = [
    { n: "Checking", s: 0.4, c: "#19c37d" },
    { n: "Savings", s: 0.35, c: "#3b82f6" },
    { n: "Investments", s: 0.25, c: "#a855f7" },
  ];
  return (
    <div className="space-y-4">
      <div className={box}>
        <p className="text-sm text-gray-400">Net worth</p>
        <p className="text-4xl font-bold text-accent mt-1">
          {money(stats.balance)}
        </p>
        <div className="flex h-3 rounded-full overflow-hidden mt-5">
          {acc.map((a) => (
            <div
              key={a.n}
              style={{ width: `${a.s * 100}%`, background: a.c }}
            />
          ))}
        </div>
      </div>
      <div className="grid md:grid-cols-3 gap-4">
        {acc.map((a) => (
          <div key={a.n} className={box}>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: a.c }}
              />
              {a.n}
            </div>
            <p className="text-2xl font-bold mt-2">
              {money(stats.balance * a.s)}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {a.s * 100}% of portfolio
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CardsView() {
  const { name, stats } = useStore();
  const [show, setShow] = useState<Record<number, boolean>>({});
  const [frozen, setFrozen] = useState<Record<number, boolean>>({});
  const cards = [
    {
      b: "VISA",
      n: "4582 9013 7745 2841",
      e: "09/29",
      g: "from-[#19c37d] to-[#0b5d3b]",
      lim: 5000,
    },
    {
      b: "MASTERCARD",
      n: "5241 8890 1234 6677",
      e: "03/28",
      g: "from-[#334155] to-[#0f172a]",
      lim: 3000,
    },
  ];
  return (
    <div className="grid md:grid-cols-2 gap-6">
      {cards.map((c, i) => {
        const spent = Math.min(c.lim, stats.expenses * (i ? 0.35 : 0.65));
        return (
          <div key={c.n} className="space-y-3">
            <div
              className={cn(
                "rounded-2xl p-6 bg-gradient-to-br h-48 flex flex-col justify-between transition",
                c.g,
                frozen[i] && "grayscale opacity-60",
              )}
            >
              <div className="flex justify-between font-bold">
                <span>Finora</span>
                <span>{c.b}</span>
              </div>
              <p className="text-xl tracking-widest">
                {show[i] ? c.n : `•••• •••• •••• ${c.n.slice(-4)}`}
              </p>
              <div className="flex justify-between text-sm">
                <span>{name.toUpperCase()}</span>
                <span>{c.e}</span>
              </div>
            </div>
            <div className={box}>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Spent this month</span>
                <span>
                  {money(spent, 0)} / {money(c.lim, 0)}
                </span>
              </div>
              <div className="h-2 rounded bg-white/10 mt-2">
                <div
                  className="h-full rounded bg-accent"
                  style={{ width: `${(spent / c.lim) * 100}%` }}
                />
              </div>
              <div className="flex gap-2 mt-4">
                <button
                  onClick={() => setShow({ ...show, [i]: !show[i] })}
                  className="flex items-center gap-1 text-xs bg-white/5 rounded-lg px-3 py-2"
                >
                  {show[i] ? <EyeOff size={14} /> : <Eye size={14} />}
                  {show[i] ? "Hide" : "Show"} number
                </button>
                <button
                  onClick={() => setFrozen({ ...frozen, [i]: !frozen[i] })}
                  className={cn(
                    "flex items-center gap-1 text-xs rounded-lg px-3 py-2",
                    frozen[i] ? "bg-blue-500/20 text-blue-300" : "bg-white/5",
                  )}
                >
                  <Snowflake size={14} />
                  {frozen[i] ? "Unfreeze" : "Freeze"} card
                </button>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function SettingsView() {
  const { name, setName, txs, stats, reset } = useStore();
  const [busy, setBusy] = useState(false);
  const downloadPdf = async () => {
    setBusy(true);
    try {
      await exportPdf(txs, stats, name);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="max-w-xl space-y-4">
      <div className={box}>
        <label className="text-sm text-gray-400">Display name</label>
        <input
          className={cn(input, "w-full mt-2")}
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className={cn(box, "flex gap-3 flex-wrap")}>
        <button
          onClick={downloadPdf}
          disabled={busy}
          className="flex h-10 w-52 shrink-0 items-center justify-center gap-2 rounded-xl bg-accent text-sm font-semibold text-black transition hover:opacity-90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {busy ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <FileText size={16} />
          )}
          Download PDF report
        </button>
        <button
          onClick={() => confirm("Reset all data to defaults?") && reset()}
          className="flex h-10 w-44 shrink-0 items-center justify-center gap-2 rounded-xl bg-red-500/15 text-sm text-red-400 transition hover:bg-red-500/25 active:scale-[0.98]"
        >
          <RotateCcw size={16} />
          Reset demo data
        </button>
      </div>
      <p className="text-xs text-gray-600">
        Your data is stored only in this browser (localStorage).
      </p>
    </div>
  );
}

const faq = [
  [
    "How is my balance calculated?",
    "Opening balance + all income − all expenses. Add a transaction and every card and chart updates instantly.",
  ],
  [
    "What is the Future Self Simulator?",
    "It projects your net worth using compound growth based on your monthly saving, spending cut and expected return, compared with your current trajectory.",
  ],
  [
    "How is the Health Score computed?",
    "A weighted mix of savings rate (35%), expense control (25%), emergency fund (20%) and goal progress (20%).",
  ],
  [
    "Where is my data stored?",
    "Only in your browser's localStorage. There is no backend or account.",
  ],
];
export function HelpView() {
  const [o, setO] = useState<number | null>(0);
  return (
    <div className="max-w-2xl space-y-3">
      {faq.map(([q, a], i) => (
        <div key={q} className={box}>
          <button
            onClick={() => setO(o === i ? null : i)}
            className="flex w-full justify-between items-center text-left font-medium"
          >
            {q}
            <ChevronDown
              size={16}
              className={cn("transition", o === i && "rotate-180")}
            />
          </button>
          {o === i && <p className="text-sm text-gray-400 mt-3">{a}</p>}
        </div>
      ))}
    </div>
  );
}
