import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        m3h: {
          red: "#E30613",
          "red-dark": "#b30810",
          "red-50": "#fef5f5",
          "red-100": "#fac5c8",
        },
      },
      fontFamily: {
        display: ["Bricolage Grotesque", "serif"],
        sans: ["Plus Jakarta Sans", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
