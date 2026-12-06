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
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular", "Menlo", "Consolas", "Liberation Mono", "monospace"],
        nav: ["-apple-system", "BlinkMacSystemFont", "Segoe UI", "Roboto", "Helvetica", "Arial", "sans-serif"],
      },
      // Typography tokens from the design spec. Swap the two font files in
      // app/fonts for the licensed Cassette / Cassette Mono webfonts and the
      // whole scale follows without touching components.
      fontSize: {
        "headline-display": ["71px", { lineHeight: "85px", letterSpacing: "-2.13px", fontWeight: "400" }],
        "headline-lg": ["49px", { lineHeight: "59px", letterSpacing: "0px", fontWeight: "400" }],
        "headline-md": ["34px", { lineHeight: "41px", letterSpacing: "0px", fontWeight: "400" }],
        "headline-sm": ["23px", { lineHeight: "28px", letterSpacing: "0px", fontWeight: "400" }],
        "body-lg": ["18px", { lineHeight: "26px", letterSpacing: "0px", fontWeight: "400" }],
        "body-md": ["16px", { lineHeight: "22px", letterSpacing: "0px", fontWeight: "400" }],
        "body-sm": ["15px", { lineHeight: "21px", letterSpacing: "0px", fontWeight: "400" }],
        "label-lg": ["16px", { lineHeight: "24px", letterSpacing: "0.48px", fontWeight: "400" }],
        "label-md": ["15px", { lineHeight: "22px", letterSpacing: "0.48px", fontWeight: "400" }],
        "label-sm": ["12px", { lineHeight: "16px", letterSpacing: "0.48px", fontWeight: "400" }],
        "code-md": ["16px", { lineHeight: "22px", letterSpacing: "0.48px", fontWeight: "400" }],
        "nav-md": ["15px", { lineHeight: "21px", letterSpacing: "0px", fontWeight: "400" }],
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
