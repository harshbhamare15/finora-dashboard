"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import OverviewCards from "@/components/dashboard/OverviewCards";
import BalanceChart from "@/components/dashboard/BalanceChart";
import RecentTransactions from "@/components/dashboard/RecentTransactions";
import ExpenseBreakdown from "@/components/dashboard/ExpenseBreakdown";
import FutureSimulator from "@/components/dashboard/FutureSimulator";
import HealthScore from "@/components/dashboard/HealthScore";
import AddTransactionModal from "@/components/dashboard/AddTransactionModal";
import {
  CardsView,
  GoalsView,
  HelpView,
  SettingsView,
  WalletView,
} from "@/components/dashboard/Views";
import { View } from "@/types";

const titles: Record<View, string> = {
  overview: "Financial Overview",
  transactions: "Transactions",
  wallet: "My Wallet",
  analytics: "Analytics",
  future: "Future Self",
  goals: "Savings Goals",
  cards: "My Cards",
  settings: "Settings",
  help: "Help Center",
};

export default function Home() {
  const [view, setView] = useState<View>("overview");
  const [query, setQuery] = useState("");
  const [modal, setModal] = useState(false);
  return (
    <div className="min-h-screen lg:flex">
      <Sidebar view={view} setView={setView} />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 min-w-0">
        <Header
          title={titles[view]}
          query={query}
          onAdd={() => setModal(true)}
          setQuery={(q) => {
            setQuery(q);
            if (q && view !== "transactions") setView("transactions");
          }}
        />
        <motion.div
          key={view}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {view === "overview" && (
            <>
              <OverviewCards />
              <div className="grid xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2 space-y-6">
                  <BalanceChart />
                  <RecentTransactions
                    limit={5}
                    onSeeAll={() => setView("transactions")}
                  />
                </div>
                <div className="space-y-6">
                  <HealthScore />
                  <ExpenseBreakdown />
                </div>
              </div>
            </>
          )}
          {view === "transactions" && <RecentTransactions query={query} />}
          {view === "analytics" && (
            <div className="grid lg:grid-cols-2 gap-6">
              <BalanceChart />
              <ExpenseBreakdown />
            </div>
          )}
          {view === "future" && (
            <>
              <FutureSimulator />
              <HealthScore />
            </>
          )}
          {view === "goals" && <GoalsView />}
          {view === "wallet" && <WalletView />}
          {view === "cards" && <CardsView />}
          {view === "settings" && <SettingsView />}
          {view === "help" && <HelpView />}
        </motion.div>
      </main>
      <AddTransactionModal open={modal} onClose={() => setModal(false)} />
    </div>
  );
}
