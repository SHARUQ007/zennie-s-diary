import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sora)", "ui-sans-serif", "system-ui"],
        script: ["var(--font-caveat)", "ui-serif", "serif"]
      },
      colors: {
        ink: "var(--ink)",
        surface: "var(--surface)",
        surfaceStrong: "var(--surface-strong)",
        accent: "var(--accent)",
        accentSoft: "var(--accent-soft)",
        glow: "var(--glow)",
        muted: "var(--muted)",
        border: "var(--border)",
        background: "var(--background)",
        highlight: "var(--highlight)",
        mood: "var(--mood)"
      },
      boxShadow: {
        soft: "0 20px 60px -40px rgba(0, 0, 0, 0.45)",
        glow: "0 0 40px var(--glow)",
        card: "0 18px 50px -30px rgba(0,0,0,0.55)"
      },
      backgroundImage: {
        "paper-texture": "radial-gradient(circle at top, rgba(255,255,255,0.6), rgba(255,255,255,0)), repeating-linear-gradient(45deg, rgba(255,255,255,0.03), rgba(255,255,255,0.03) 2px, rgba(0,0,0,0.02) 4px)",
        "star-dust": "radial-gradient(circle at 10% 20%, rgba(255,255,255,0.6) 0.5px, transparent 1px), radial-gradient(circle at 60% 40%, rgba(255,255,255,0.5) 0.5px, transparent 1px), radial-gradient(circle at 80% 70%, rgba(255,255,255,0.4) 0.5px, transparent 1px)"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" }
        },
        shimmer: {
          "0%": { transform: "translateX(-120%)" },
          "100%": { transform: "translateX(120%)" }
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" }
        },
        drift: {
          "0%": { transform: "translateY(-10%)" },
          "100%": { transform: "translateY(10%)" }
        }
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        shimmer: "shimmer 4s ease-in-out infinite",
        pulseSoft: "pulseSoft 3s ease-in-out infinite",
        drift: "drift 14s ease-in-out infinite"
      }
    }
  },
  plugins: []
};

export default config;
