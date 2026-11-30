/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17324a",
        muted: "#557386",
        faint: "#8299a7",
        line: "#d4e7ed",
        paper: "#fbfeff",
        wash: "#eef9fb",
        brand: {
          DEFAULT: "#0f6176",
          dark: "#0a4353",
          soft: "#dff3f7",
        },
        haldi: {
          DEFAULT: "#2b9aaa",
          soft: "#e4f7fa",
          dark: "#166c7b",
        },
        footer: "#123b4a",
        danger: "#b42318",
      },
      fontFamily: {
        sans: ['"Anek Latin"', '"Anek Devanagari"', "system-ui", "-apple-system", '"Segoe UI"', "sans-serif"],
      },
      maxWidth: {
        site: "1160px",
      },
      borderRadius: {
        card: "14px",
      },
    },
  },
  plugins: [],
};
