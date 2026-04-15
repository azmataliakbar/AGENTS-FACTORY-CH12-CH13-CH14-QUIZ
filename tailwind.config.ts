import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts}",
  ],
  safelist: [
    // Blue chapter theme
    "from-blue-600", "to-blue-900",
    "bg-blue-50", "bg-blue-100", "bg-blue-600",
    "text-blue-700", "hover:bg-blue-700",
    // Purple chapter theme
    "from-purple-600", "to-purple-900",
    "bg-purple-50", "bg-purple-100", "bg-purple-600",
    "text-purple-700", "hover:bg-purple-700",
    // Emerald chapter theme
    "from-emerald-500", "to-emerald-800",
    "bg-emerald-50", "bg-emerald-100", "bg-emerald-600",
    "text-emerald-700", "hover:bg-emerald-700",
    // Timer states
    "bg-yellow-500", "bg-red-600",
    // Correct/wrong states
    "bg-green-100", "border-green-500", "text-green-800",
    "bg-red-100", "border-red-500", "text-red-800",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
export default config;
