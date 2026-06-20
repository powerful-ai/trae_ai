/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.5rem",
        lg: "2rem",
      },
      screens: {
        sm: "640px",
        md: "768px",
        lg: "1024px",
        xl: "1280px",
      },
    },
    extend: {
      colors: {
        parchment: {
          50: "#FFFCF8",
          100: "#FDF8F3",
          200: "#F7EDE3",
          300: "#EFE0D1",
        },
        ink: {
          DEFAULT: "#1B1F3B",
          light: "#2E3359",
          muted: "#6B7094",
        },
        terracotta: {
          DEFAULT: "#E07A5F",
          light: "#E99B85",
          dark: "#C45F45",
        },
        sage: {
          DEFAULT: "#81B29A",
          light: "#A3C9B6",
          dark: "#5F947B",
        },
        mustard: {
          DEFAULT: "#F2CC8F",
          light: "#F7E0B6",
          dark: "#D9B06E",
        },
      },
      fontFamily: {
        display: ["Bricolage Grotesque", "Noto Sans JP", "Noto Sans KR", "sans-serif"],
        body: ["Literata", "Noto Sans JP", "Noto Sans KR", "serif"],
        jp: ["Noto Sans JP", "sans-serif"],
        kr: ["Noto Sans KR", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        paper: "0 4px 24px rgba(27, 31, 59, 0.06)",
        float: "0 12px 32px rgba(27, 31, 59, 0.12)",
        stamp: "2px 2px 0 rgba(27, 31, 59, 0.08)",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.4s ease-out forwards",
        wiggle: "wiggle 0.4s ease-in-out",
        pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        wiggle: {
          "0%, 100%": { transform: "translateX(0)" },
          "25%": { transform: "translateX(-4px)" },
          "75%": { transform: "translateX(4px)" },
        },
      },
    },
  },
  plugins: [],
};
