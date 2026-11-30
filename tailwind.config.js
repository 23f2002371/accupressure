/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#243044",
        muted: "#607080",
        faint: "#8c99a8",
        line: "#e1e6ec",
        paper: "#fdfcfb",
        wash: "#f5f7fa",
        brand: {
          DEFAULT: "#365b86",
          dark: "#28466a",
          soft: "#e7eef7",
        },
        haldi: {
          DEFAULT: "#c87941",
          soft: "#f8ebe2",
          dark: "#8f4b24",
        },
        footer: "#1f2c3d",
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
