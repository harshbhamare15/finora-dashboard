export interface SimInput {
  saving: number;
  cut: number;
  ret: number;
  years: number;
}
export const BASELINE: SimInput = { saving: 8000, cut: 0, ret: 3, years: 10 };
export const START = 300000,
  MONTHLY_EXPENSE = 41118;
function run(i: SimInput, start = START, exp = MONTHLY_EXPENSE) {
  const contrib = i.saving + (exp * i.cut) / 100,
    r = i.ret / 100 / 12;
  const pts: number[] = [start];
  let b = start;
  for (let mth = 1; mth <= i.years * 12; mth++) {
    b = b * (1 + r) + contrib;
    pts.push(b);
  }
  return pts;
}
export function project(i: SimInput, start = START, exp = MONTHLY_EXPENSE) {
  const plan = run(i, start, exp),
    base = run({ ...BASELINE, years: i.years }, start, exp);
  const y0 = new Date().getFullYear();
  const data = Array.from({ length: i.years + 1 }, (_, y) => ({
    year: y0 + y,
    plan: Math.round(plan[y * 12]),
    baseline: Math.round(base[y * 12]),
  }));
  const milestones = [500000, 1000000, 2500000, 5000000].map((t) => {
    const idx = plan.findIndex((v) => v >= t);
    return { target: t, months: idx < 0 ? null : idx };
  });
  return {
    data,
    milestones,
    final: plan[plan.length - 1],
    baseFinal: base[base.length - 1],
  };
}
