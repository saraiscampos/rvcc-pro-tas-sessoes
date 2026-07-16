import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#effaf7",
          100: "#d9f2ec",
          500: "#15937f",
          600: "#0d7768",
          700: "#0b5f56",
          900: "#073b37",
        },
        ink: "#18312f",
      },
      boxShadow: {
        soft: "0 18px 50px rgba(11,95,86,.12)",
      },
    },
  },
  plugins: [],
} satisfies Config;
