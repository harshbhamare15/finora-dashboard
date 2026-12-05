import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: { extend: { colors: { bg: "#080b0a", surface: "#111714", accent: "#19c37d" } } },
  plugins: [],
};
export default config;
