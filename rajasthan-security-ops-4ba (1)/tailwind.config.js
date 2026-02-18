/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,ts}", "./src/**/*.html", "./src/**/*.ts"],
  theme: {
    extend: {
      colors: {
        // Government Portal Color Palette
        "gov-navy": "#0B3C5D",
        "gov-blue": "#0052B4",
        "gov-blue-dark": "#003D82",
        "gov-light-grey": "#F4F6F8",
        "gov-border": "#D4D4D8",
        "gov-text": "#18202F",
        "gov-muted": "#6B7280",
      },
      fontFamily: {
        sans: ["Segoe UI", "Roboto", "sans-serif"],
      },
      fontSize: {
        xs: ["12px", "16px"],
        sm: ["13px", "18px"],
        base: ["14px", "20px"],
        lg: ["16px", "22px"],
        xl: ["18px", "26px"],
        "2xl": ["20px", "28px"],
        "3xl": ["24px", "32px"],
        "4xl": ["28px", "36px"],
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};
