import { Tx } from "@/types";

type Stats = {
  balance: number;
  income: number;
  expenses: number;
  savings: number;
};

const fmt = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const iso = (s: string) => {
  const d = new Date(s);
  return isNaN(+d) ? s : fmt(d);
};
const time = (s: string) => {
  const t = +new Date(s);
  return isNaN(t) ? 0 : t;
};
const sorted = (txs: Tx[]) =>
  [...txs].sort((a, b) => time(b.date) - time(a.date) || b.id - a.id);
const inr = (n: number) =>
  "Rs. " +
  n.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

export async function exportPdf(txs: Tx[], stats: Stats, name: string) {
  const { default: jsPDF } = await import("jspdf");
  const { default: autoTable } = await import("jspdf-autotable");
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const W = doc.internal.pageSize.getWidth();
  const H = doc.internal.pageSize.getHeight();

  // Header band
  doc.setFillColor(8, 11, 10);
  doc.rect(0, 0, W, 90, "F");
  doc.setFillColor(25, 195, 125);
  doc.roundedRect(40, 26, 38, 38, 9, 9, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(4, 17, 11);
  doc.text("F", 52, 53);
  doc.setFontSize(20);
  doc.setTextColor(255, 255, 255);
  doc.text("Finora", 90, 45);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(160, 170, 165);
  doc.text("Transactions Report", 90, 60);
  doc.text(`Prepared for ${name || "User"}`, W - 40, 42, { align: "right" });
  doc.text(
    `Generated ${new Date().toLocaleDateString("en-US", { dateStyle: "long" })}`,
    W - 40,
    56,
    { align: "right" },
  );

  // Summary boxes
  const items: [string, number][] = [
    ["Balance", stats.balance],
    ["Income", stats.income],
    ["Expenses", stats.expenses],
    ["Savings", stats.savings],
  ];
  const bw = (W - 80 - 30) / 4;
  items.forEach(([label, value], i) => {
    const x = 40 + i * (bw + 10);
    doc.setFillColor(236, 247, 241);
    doc.roundedRect(x, 110, bw, 52, 8, 8, "F");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(100, 110, 105);
    doc.text(label, x + 12, 128);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(10, 20, 15);
    doc.text(inr(value), x + 12, 150);
  });

  // Table
  autoTable(doc, {
    startY: 182,
    head: [["Date", "Name", "Category", "Type", "Amount"]],
    body: sorted(txs).map((t) => [
      iso(t.date),
      t.name,
      t.category,
      t.type === "income" ? "Income" : "Expense",
      `${t.type === "income" ? "+" : "-"}${inr(t.amount)}`,
    ]),
    styles: { fontSize: 9, cellPadding: 6 },
    headStyles: { fillColor: [25, 195, 125], textColor: [4, 17, 11] },
    alternateRowStyles: { fillColor: [247, 251, 249] },
    columnStyles: { 4: { halign: "right", fontStyle: "bold" } },
    margin: { left: 40, right: 40, bottom: 40 },
    didParseCell: (d) => {
      if (d.section === "body" && d.column.index === 4) {
        d.cell.styles.textColor = String(d.cell.raw).startsWith("+")
          ? [15, 140, 90]
          : [200, 60, 60];
      }
    },
  });

  // Footer on every page
  const pages = doc.getNumberOfPages();
  for (let i = 1; i <= pages; i++) {
    doc.setPage(i);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(140, 150, 145);
    doc.text(
      `Finora - Wealth, Simplified   |   Page ${i} of ${pages}`,
      W / 2,
      H - 20,
      { align: "center" },
    );
  }
  doc.save(`finora-report-${fmt(new Date())}.pdf`);
}
