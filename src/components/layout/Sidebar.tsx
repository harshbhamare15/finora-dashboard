"use client";
import {
  LayoutDashboard,
  ArrowLeftRight,
  Wallet,
  BarChart3,
  Target,
  CreditCard,
  Settings,
  HelpCircle,
  Sparkles,
  RotateCcw,
} from "lucide-react";
import { View } from "@/types";
import { cn } from "@/lib/utils";
import Logo from "@/components/ui/Logo";
import { useStore } from "@/lib/store";

const items: { id: View; label: string; icon: typeof Wallet }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "transactions", label: "Transactions", icon: ArrowLeftRight },
  { id: "wallet", label: "My Wallet", icon: Wallet },
  { id: "analytics", label: "Analytics", icon: BarChart3 },
  { id: "future", label: "Future Self", icon: Sparkles },
  { id: "goals", label: "Savings Goals", icon: Target },
  { id: "cards", label: "My Cards", icon: CreditCard },
];
const bottom: { id: View; label: string; icon: typeof Wallet }[] = [
  { id: "settings", label: "Settings", icon: Settings },
  { id: "help", label: "Help Center", icon: HelpCircle },
];

export default function Sidebar({
  view,
  setView,
}: {
  view: View;
  setView: (v: View) => void;
}) {
  const { reset } = useStore();
  const btn = (it: (typeof items)[number]) => (
    <button
      key={it.id}
      onClick={() => setView(it.id)}
      className={cn(
        "flex items-center gap-3 w-full rounded-xl px-3 py-2.5 text-sm transition whitespace-nowrap",
        view === it.id
          ? "bg-accent/15 text-accent font-medium"
          : "text-gray-400 hover:bg-white/5 hover:text-white",
      )}
    >
      <it.icon size={18} />
      <span>{it.label}</span>
      {it.id === "future" && (
        <span className="ml-auto text-[10px] bg-accent text-black rounded px-1.5 py-0.5 font-semibold">
          NEW
        </span>
      )}
    </button>
  );
  return (
    <aside className="lg:w-64 lg:h-screen lg:sticky lg:top-0 bg-surface border-b lg:border-b-0 lg:border-r border-white/5 p-4 flex lg:flex-col gap-4 overflow-x-auto">
      <div className="flex items-center gap-2 px-2 lg:py-3 shrink-0">
        <Logo size={36} />
        <div className="hidden sm:block">
          <div className="font-bold text-lg leading-none">Finora</div>
          <div className="text-[10px] text-gray-500">Wealth, Simplified</div>
        </div>
      </div>
      <nav className="flex lg:flex-col gap-1 lg:flex-1">{items.map(btn)}</nav>
      <div className="flex lg:flex-col gap-1 lg:border-t border-white/5 lg:pt-3">
        {bottom.map(btn)}
        <button
          onClick={() =>
            confirm("Reset all data to the demo defaults?") && reset()
          }
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-red-400 hover:bg-red-500/10 whitespace-nowrap"
        >
          <RotateCcw size={18} />
          Reset Demo
        </button>
      </div>
    </aside>
  );
}
