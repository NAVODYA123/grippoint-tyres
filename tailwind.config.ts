import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#090a0c",
        panel: "#13151a",
        line: "#292c32",
        grip: "#facc15",
      },
      boxShadow: {
        glow: "0 0 40px rgba(250, 204, 21, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;
