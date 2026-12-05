"use client";
import { useState } from "react";
import { Search, Bell, Calendar, Plus, Hand } from "lucide-react";
import { useStore } from "@/lib/store";

export default function Header({
  title,
  query,
  setQuery,
  onAdd,
}: {
  title: string;
  query: string;
  setQuery: (q: string) => void;
  onAdd: () => void;
}) {
  const { name, stats, categories, goals } = useStore();
  const [searchOpen, setSearchOpen] = useState(false);
  const [bellOpen, setBellOpen] = useState(false);
  const [read, setRead] = useState(false);
  const today = new Date().toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
  const rate = stats.income
    ? Math.round((stats.savings / stats.income) * 100)
    : 0;
  const top = categories[0],
    goal = goals[0];
  const notes = [
    `Your savings rate is ${rate}%`,
    top ? `Top spending category: ${top.name}` : "No expenses yet",
    goal
      ? `${goal.name}: ${Math.round((goal.saved / goal.target) * 100)}% complete`
      : "Create a savings goal",
  ];
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 mb-6">
      <div className="min-w-0">
        <p className="flex items-center gap-2 text-sm text-gray-400 min-w-0">
          <span className="shrink-0">Welcome back,</span>
          <span className="font-medium text-white truncate max-w-[10rem] sm:max-w-xs">
            {name || "there"}
          </span>
          <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-accent/15 text-accent">
            <Hand size={12} />
          </span>
        </p>
        <h1 className="text-2xl font-bold">{title}</h1>
      </div>
      <div className="relative ml-auto flex max-w-full flex-wrap items-center justify-end gap-2 sm:gap-3">
        {searchOpen && (
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search transactions…"
            className="bg-surface border border-white/10 rounded-xl px-3 py-2 text-sm outline-none focus:border-accent w-[calc(100vw-2rem)] max-w-full sm:w-56"
          />
        )}
        <button
          aria-label="Search"
          onClick={() => {
            setSearchOpen(!searchOpen);
            if (searchOpen) setQuery("");
          }}
          className="h-10 w-10 shrink-0 grid place-items-center rounded-xl bg-surface border border-white/5 hover:border-accent/40"
        >
          <Search size={18} />
        </button>
        <div className="sm:relative">
          <button
            aria-label="Notifications"
            onClick={() => {
              setBellOpen(!bellOpen);
              setRead(true);
            }}
            className="h-10 w-10 shrink-0 grid place-items-center rounded-xl bg-surface border border-white/5 hover:border-accent/40 relative"
          >
            <Bell size={18} />
            {!read && (
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-accent" />
            )}
          </button>
          {bellOpen && (
            <div className="absolute right-0 top-full mt-2 w-[min(18rem,calc(100vw-2rem))] z-30 bg-surface border border-white/10 rounded-2xl p-3 shadow-2xl space-y-2">
              {notes.map((n) => (
                <div
                  key={n}
                  className="text-sm text-gray-300 rounded-lg bg-white/5 p-2.5"
                >
                  {n}
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="hidden md:flex items-center gap-2 h-10 px-3 rounded-xl bg-surface border border-white/5 text-sm text-gray-300">
          <Calendar size={16} className="text-accent" />
          {today}
        </div>
        <button
          onClick={onAdd}
          className="flex shrink-0 items-center gap-1.5 h-10 px-4 rounded-xl bg-accent text-black text-sm font-semibold hover:opacity-90"
        >
          <Plus size={16} />
          <span className="hidden sm:inline">Add</span>
        </button>
        <div className="h-10 w-10 shrink-0 rounded-xl bg-surface border border-white/5 grid place-items-center font-bold text-accent">
          {(name || "U")[0].toUpperCase()}
        </div>
      </div>
    </header>
  );
}
