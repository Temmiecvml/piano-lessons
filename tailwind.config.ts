import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#172026",
        paper: "#fbf7ef",
        navy: "#17283a",
        gold: "#b88a34"
      }
    }
  },
  plugins: []
};

export default config;
