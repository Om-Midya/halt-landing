/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          50:  "#FAFAF7",
          100: "#F4F2EC",
          200: "#E5E1D6",
          300: "#B7B1A0",
          400: "#7C7766",
          500: "#48433A",
          600: "#2A2722",
          700: "#1A1814",
          800: "#0F0E0B",
          900: "#070605",
        },
        plasma: {
          50:  "#F5EEFF",
          100: "#E9DBFF",
          200: "#D4B8FF",
          300: "#B794F4",
          400: "#9F6EF0",
          500: "#7C3AED",
          600: "#5B21B6",
          700: "#3B0F70",
        },
        signal: {
          ok:   "#34D399",
          warn: "#F5C26B",
          err:  "#FF6B6B",
          info: "#7DD3FC",
        },
      },
      fontFamily: {
        display: ["'Instrument Serif'", "ui-serif", "Georgia", "serif"],
        sans: ["'Geist'", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      letterSpacing: {
        tightest: "-0.04em",
        editorial: "-0.03em",
      },
      keyframes: {
        "scan-line": {
          "0%":   { transform: "translateY(-100%)", opacity: "0" },
          "10%":  { opacity: "0.6" },
          "90%":  { opacity: "0.6" },
          "100%": { transform: "translateY(100%)", opacity: "0" },
        },
        "pulse-dot": {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%":      { opacity: "0.4", transform: "scale(0.85)" },
        },
        "drift-up": {
          "0%":   { transform: "translateY(8px)", opacity: "0" },
          "100%": { transform: "translateY(0)",   opacity: "1" },
        },
        "ticker": {
          "0%":   { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "scan-line": "scan-line 4s linear infinite",
        "pulse-dot": "pulse-dot 1.4s ease-in-out infinite",
        "drift-up":  "drift-up 600ms cubic-bezier(.2,.7,.2,1) both",
        "ticker":    "ticker 40s linear infinite",
      },
    },
  },
  plugins: [],
};
