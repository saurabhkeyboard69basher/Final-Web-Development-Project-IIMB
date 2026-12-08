import type { Config } from "tailwindcss";
import plugin from "tailwindcss/plugin";

function toLv(val: string): string {
  return val.replace(/(\d)(vh|vw)\b/g, "$1l$2");
}

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "bg-1": "hsl(var(--bg-1) / <alpha-value>)",
        "bg-2": "hsl(var(--bg-2) / <alpha-value>)",
        "bg-3": "hsl(var(--bg-3) / <alpha-value>)",
        "accent-1": "hsl(var(--accent-1) / <alpha-value>)",
        "accent-2": "hsl(var(--accent-2) / <alpha-value>)",
        "accent-3": "hsl(var(--accent-3) / <alpha-value>)",
        "fg-1": "hsl(var(--fg-1) / <alpha-value>)",
        "fg-2": "hsl(var(--fg-2) / <alpha-value>)",
        "fg-3": "hsl(var(--fg-3) / <alpha-value>)",
        overlay: "hsl(var(--overlay) / <alpha-value>)",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        sans: ["var(--font-sans)"],
        mono: ["var(--font-mono)"],
      },
      fontSize: {
        xs: ["1rem", { lineHeight: "0.8" }],
        sm: ["1.25rem", { lineHeight: "0.8" }],
        base: ["1.5rem", { lineHeight: "0.8" }],
        md: ["1.75rem", { lineHeight: "0.8" }],
        lg: ["2rem", { lineHeight: "0.8" }],
        xl: ["2.5rem", { lineHeight: "0.8" }],
        "3xl": ["1.875rem", { lineHeight: "2.25rem" }],
      },
      transitionTimingFunction: {
        "in-out-quint": "cubic-bezier(0.83, 0, 0.17, 1)",
        "out-quint": "cubic-bezier(0.22, 1, 0.36, 1)",
        "in-out-cubic": "cubic-bezier(0.65, 0, 0.35, 1)",
      },
      keyframes: {
        "bounce-elastic": {
          "0%": { transform: "translateY(0)" },
          "16%": { transform: "translateY(-32.27%)" },
          "28%": { transform: "translateY(13.12%)" },
          "44%": { transform: "translateY(-4.63%)" },
          "59%": { transform: "translateY(1.64%)" },
          "73%": { transform: "translateY(-0.58%)" },
          "88%": { transform: "translateY(0.2%)" },
          "100%": { transform: "translateY(0)" },
        },
      },
      animation: {
        "bounce-elastic": "bounce-elastic 1s ease-out forwards",
        "spin-minute": "spin 60s linear infinite",
        "spin-second": "spin 1s linear infinite",
      },
    },
  },
  plugins: [
    plugin(function ({ addUtilities, matchUtilities }) {
      addUtilities({
        ".h-lvh": {
          height: ["100vh", "100lvh"],
        },
        ".min-h-lvh": {
          "min-height": ["100vh", "100lvh"],
        },
        ".bottom-lvh": {
          bottom: ["100vh", "100lvh"],
        },
        ".-mb-lvh-full": {
          "margin-bottom": "-100lvh",
        },
      });

      matchUtilities({
        "h-lv": (value) => ({ height: [value, toLv(value)] }),
        "min-h-lv": (value) => ({ "min-height": [value, toLv(value)] }),
        "max-h-lv": (value) => ({ "max-height": [value, toLv(value)] }),
        "w-lv": (value) => ({ width: [value, toLv(value)] }),
        "mt-lv": (value) => ({ "margin-top": [value, toLv(value)] }),
        "mb-lv": (value) => ({ "margin-bottom": [value, toLv(value)] }),
        "top-lv": (value) => ({ top: [value, toLv(value)] }),
        "text-lv": (value) => ({ "font-size": [value, toLv(value)] }),
        "grid-cols-auto-fit": (value) => ({
          "grid-template-columns": `repeat(auto-fit, minmax(min(100%, ${value}), 1fr))`,
        }),
      });
    }),
  ],
};

export default config;
