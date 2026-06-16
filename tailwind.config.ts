import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-pretendard)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(45, 212, 191, 0.18)",
      },
    },
  },
  plugins: [],
};

export default config;
