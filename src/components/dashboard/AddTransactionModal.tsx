"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useStore } from "@/lib/store";
import { cn } from "@/lib/utils";

const EXP = ["Housing", "Shopping", "Food", "Transport", "Others"];
export default function AddTransactionModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const { addTx } = useStore();
  const [type, setType] = useState<"income" | "expense">("expense");
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [cat, setCat] = useState("Food");
  const [err, setErr] = useState("");
  const submit = () => {
    const a = parseFloat(amount);
    if (!name.trim()) return setErr("Enter a name.");
    if (!(a > 0)) return setErr("Enter a valid amount.");
    addTx({
      name: name.trim(),
      amount: a,
      type,
      category: type === "income" ? "Income" : cat,
    });
    setName("");
    setAmount("");
    setErr("");
    onClose();
  };
  const field =
    "w-full bg-bg border border-white/10 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-accent";
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/70 grid place-items-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, y: 10 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-surface border border-white/10 rounded-2xl p-6 space-y-4"
          >
            <div className="flex justify-between items-center">
              <h3 className="font-semibold text-lg">Add Transaction</h3>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>
            <div className="grid grid-cols-2 bg-bg rounded-xl p-1">
              {(["expense", "income"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  className={cn(
                    "py-2 text-sm rounded-lg capitalize",
                    type === t
                      ? "bg-accent text-black font-semibold"
                      : "text-gray-400",
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
            <input
              className={field}
              placeholder="Name (e.g. Coffee)"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              className={field}
              placeholder="Amount"
              type="number"
              min="0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
            {type === "expense" && (
              <select
                className={field}
                value={cat}
                onChange={(e) => setCat(e.target.value)}
              >
                {EXP.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            )}
            {err && <p className="text-xs text-red-400">{err}</p>}
            <button
              onClick={submit}
              className="w-full bg-accent text-black font-semibold rounded-xl py-2.5 hover:opacity-90"
            >
              Add
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
