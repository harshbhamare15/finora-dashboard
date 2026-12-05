import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { StoreProvider } from "@/lib/store";

const inter = Inter({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "Finora | Personal Finance Dashboard",
    template: "%s | Finora",
  },
  description:
    "Finora – Your Money. Your Future. Your Control. A premium personal finance dashboard with a Future Self Simulator and Financial Health Score.",
  keywords: [
    "finance dashboard",
    "personal finance",
    "wealth management",
    "Next.js",
    "fintech",
  ],
  openGraph: {
    title: "Finora | Personal Finance Dashboard",
    description: "Your Money. Your Future. Your Control.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#080b0a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-bg text-white antialiased`}>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
