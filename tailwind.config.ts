import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "var(--background)",
        accent: "var(--accent)",
        cream: "var(--text)",
        sand: "var(--muted)",
        cyan: "var(--teal)",
        coal: "var(--surface)",
      },
      fontFamily: {
        sans: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "Liberation Mono", "monospace"],
        mono: ["ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "Liberation Mono", "monospace"],
      },
      // Typography tokens from the design spec. The font family stays on the
      // system monospace stack; only the scale is tokenized here.
      fontSize: {
        // headline-display stays reserved for a true hero; page H1s cap at lg.
        "headline-display": ["71px", { lineHeight: "85px", letterSpacing: "-2.13px", fontWeight: "400" }],
        "headline-lg": ["49px", { lineHeight: "59px", letterSpacing: "0px", fontWeight: "400" }],
        "headline-md": ["32px", { lineHeight: "38px", letterSpacing: "0px", fontWeight: "400" }],
        "headline-sm": ["23px", { lineHeight: "28px", letterSpacing: "0px", fontWeight: "400" }],
        "body-lg": ["17px", { lineHeight: "26px", letterSpacing: "0px", fontWeight: "400" }],
        "body-md": ["15px", { lineHeight: "24px", letterSpacing: "0px", fontWeight: "400" }],
        "body-sm": ["13px", { lineHeight: "20px", letterSpacing: "0px", fontWeight: "400" }],
        "label-lg": ["14px", { lineHeight: "22px", letterSpacing: "0.4px", fontWeight: "400" }],
        "label-md": ["13px", { lineHeight: "20px", letterSpacing: "0.4px", fontWeight: "400" }],
        "label-sm": ["11px", { lineHeight: "16px", letterSpacing: "0.4px", fontWeight: "400" }],
        "code-md": ["14px", { lineHeight: "22px", letterSpacing: "0.4px", fontWeight: "400" }],
        "nav-md": ["14px", { lineHeight: "20px", letterSpacing: "0px", fontWeight: "400" }],
      },
      boxShadow: {
        glow:
          "0 0 0 1px rgba(34, 211, 238, 0.16), 0 24px 80px rgba(0, 0, 0, 0.34)",
      },
    },
  },
  plugins: [],
};

export default config;
