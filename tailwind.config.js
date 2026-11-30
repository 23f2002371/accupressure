/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#1c2522",
        muted: "#5b6762",
        faint: "#8a9590",
        line: "#dde5e1",
        paper: "#ffffff",
        wash: "#f4f8f6",
        brand: {
          DEFAULT: "#0b5d55",
          dark: "#084840",
          soft: "#e3efeb",
        },
        haldi: {
          DEFAULT: "#d99a1e",
          soft: "#fbf1dc",
          dark: "#8a5d07",
        },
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
