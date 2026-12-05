# Finora – Personal Finance & Wealth Dashboard

> **Your Money. Your Future. Your Control.**

A premium dark-themed fintech dashboard built with Next.js, TypeScript and Tailwind CSS. Frontend-only, with data persisted in the browser.

## ✨ Highlights

- **Future Self Simulator** – adjust monthly saving, spending cut, investment return and time horizon; see your projected net worth vs. your current trajectory, plus milestone dates ($50k → $500k).
- **Financial Health Score** – animated 0–100 gauge from savings rate, expense control, emergency fund and goal progress.
- **Fully interactive** – add / delete transactions (every card, chart and score updates live), create savings goals, freeze virtual cards, export CSV.
- **Persistent** – data survives refresh via `localStorage`.
- Interactive area chart (3M / 6M / 1Y), doughnut expense breakdown, search, notifications, responsive layout.

## 🛠 Tech Stack

Next.js 14 (App Router) · TypeScript · Tailwind CSS · Recharts · Framer Motion · Lucide React

## 🚀 Run locally

```bash
npm install
npm run dev   # http://localhost:3000
```

## 📁 Structure

```
src/
├── app/            layout, page, globals, icon
├── components/     layout/ (Sidebar, Header) · dashboard/ · ui/
├── lib/            store (context + localStorage), projection maths, data, utils
└── types/
```

## 🗺 Roadmap

Backend & auth, real bank-data integrations, budgets & recurring payments, multi-currency.

## 📸 Screenshots

### Overview

![Overview](./screenshots/overview.png)

### Future Self

![Future Self](./screenshots/future-self.png)

### Cards

![Cards](./screenshots/cards.png)

### Saving Goal

![Saving Goal](./screenshots/saving-goal.png)
