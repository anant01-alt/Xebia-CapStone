/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    // Overrides (not extends) Tailwind's default border-radius scale: every
    // rounded-* utility across the whole project is 25% smaller than the
    // Tailwind default. "full" is left untouched since it produces true
    // circles/pills, not square-cornered rectangles.
    borderRadius: {
      none: "0px",
      sm: "4px",
      DEFAULT: "8px",
      md: "12px",
      lg: "16px",
      xl: "20px",
      "2xl": "24px",
      "3xl": "32px",
      full: "9999px",
    },
    extend: {
      colors: {
        primary: {
          DEFAULT: "#3B82F6",
          dark: "#2563EB",
          light: "#60A5FA",
        },
        accent: {
          DEFAULT: "#10B981",
          dark: "#059669",
          light: "#34D399",
        },
        dark: {
          DEFAULT: "#09090B",
          surface: "#18181B",
          card: "#27272A",
        },
        surface: {
          page: "#09090B",
          card: "#18181B",
          border: "#27272A",
        },
      },
      fontFamily: {
        display: ["'Inter'", "sans-serif"],
        sans: ["'Inter'", "sans-serif"],
      },
      boxShadow: {
        shell: "0 20px 60px rgba(0, 0, 0, 0.35)",
      },
      keyframes: {
        fadeInUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        blink: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0" },
        },
        revealUp: {
          "0%": { opacity: "0", transform: "translateY(28px) scale(0.98)", filter: "blur(6px)" },
          "100%": { opacity: "1", transform: "translateY(0) scale(1)", filter: "blur(0)" },
        },
        gradientPan: {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        floatSlow: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "50%": { transform: "translate(14px, -18px)" },
        },
        floatSlower: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "50%": { transform: "translate(-18px, 16px)" },
        },
        pulseDot: {
          "0%, 100%": { transform: "scale(1)", opacity: "1" },
          "50%": { transform: "scale(1.5)", opacity: "0.6" },
        },
      },
      animation: {
        fadeInUp: "fadeInUp 0.8s ease-out both",
        fadeIn: "fadeIn 1s ease-out both",
        blink: "blink 1s step-end infinite",
        revealUp: "revealUp 0.9s cubic-bezier(0.16,1,0.3,1) both",
        gradientPan: "gradientPan 6s ease-in-out infinite",
        floatSlow: "floatSlow 9s ease-in-out infinite",
        floatSlower: "floatSlower 11s ease-in-out infinite",
        pulseDot: "pulseDot 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
