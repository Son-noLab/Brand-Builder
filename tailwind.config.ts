import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
    "./src/lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // no.Lab ink system — near-black, sober, cinematic
        ink: {
          DEFAULT: "#08080A",
          soft: "#0E0E12",
          raised: "#15151B",
        },
        bone: {
          DEFAULT: "#F4F1E9",
          dim: "#C9C5BB",
          muted: "#8A867C",
          faint: "#56544E",
        },
        // single restrained lab accent
        lab: {
          DEFAULT: "#C8F04A",
          soft: "#9FBD3C",
          glow: "rgba(200, 240, 74, 0.16)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      letterSpacing: {
        ultra: "0.28em",
        wide2: "0.16em",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      transitionTimingFunction: {
        cinema: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        grain: {
          "0%, 100%": { transform: "translate(0,0)" },
          "25%": { transform: "translate(-2%, 1%)" },
          "50%": { transform: "translate(1%, -2%)" },
          "75%": { transform: "translate(-1%, 2%)" },
        },
        breathe: {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "0.9" },
        },
      },
      animation: {
        grain: "grain 8s steps(6) infinite",
        breathe: "breathe 4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
