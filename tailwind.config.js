/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,jsx,ts,tsx}", "./components/**/*.{js,jsx,ts,tsx}"],
  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#C67C4E",
        secondary: "#10B981",
        background: "#F3F4F6",
        textPrimary: "#030303",
        textSecondary: "#6B7280",
      },
      fontFamily: {
        // 'Gilroy' is registered via expo-font on mobile and @font-face on web
        sans: [
          "Gilroy",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
        ],
        display: ["Gilroy", "system-ui"],
      },
    },
  },
  plugins: [],
};
