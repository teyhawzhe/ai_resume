import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        parchment: "#f4efe6",
        ink: "#171411",
        rust: "#8d3e1f",
        ochre: "#bf8b30",
        pine: "#23433b",
      },
      fontFamily: {
        display: ["Iowan Old Style", "Palatino Linotype", "Book Antiqua", "serif"],
        body: ["Avenir Next", "Segoe UI", "sans-serif"],
      },
      boxShadow: {
        editorial: "0 24px 80px rgba(23, 20, 17, 0.16)",
      },
      backgroundImage: {
        grain:
          "radial-gradient(circle at 20% 20%, rgba(191,139,48,0.14), transparent 40%), radial-gradient(circle at 80% 0%, rgba(35,67,59,0.18), transparent 35%), linear-gradient(135deg, rgba(244,239,230,0.96), rgba(235,226,214,0.88))",
      },
    },
  },
  plugins: [],
};

export default config;
