/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        void: "#030308",
        ink: "#0c0a17",
        surface: "#0c0a17",
        darkblue: {
            400: "#3B82F6",
          500: "#2563EB",
          600: "#1D4ED8",
          700: "#1E3A8A",
        },
        neon: {
          blue: "#3ff0ff",
          dim: "#1c8fa0",
        },
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      backgroundImage: {
        "grid-lines":
          "linear-gradient(rgba(37,34,202,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 0, 255, 0.08) 1px, transparent 1px)",
        "radial-fade":
          "radial-gradient(circle at 50% 30%, rgba(59,130,246,0.25), transparent 60%)",
      },
      boxShadow: {
        "glow-darkblue": "0 0 30px rgba(59,130,246,0.35)",
        "glow-blue": "0 0 30px rgba(63,240,255,0.25)",
      },
      animation: {
        "gradient-shift": "gradient-shift 12s ease infinite",
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "bounce-slow": "bounce 2.2s infinite",
      },
      keyframes: {
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
      },
    },
  },
  plugins: [],
};
