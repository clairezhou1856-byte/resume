import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        gold: {
          DEFAULT: "#c9a227",
          light: "#dfc56a",
          dark: "#8f7019"
        },
        navy: {
          DEFAULT: "#1e3a5f",
          deep: "#152a45",
          muted: "#2d4a6f"
        },
        paper: "#faf8f5"
      },
      fontFamily: {
        sans: [
          "PingFang SC",
          "Hiragino Sans GB",
          "Microsoft YaHei",
          "Noto Sans SC",
          "system-ui",
          "sans-serif"
        ],
        display: [
          "Songti SC",
          "Noto Serif SC",
          "STSong",
          "SimSun",
          "serif"
        ]
      },
      boxShadow: {
        poster:
          "0 22px 50px -12px rgba(21, 42, 69, 0.18), 0 0 0 1px rgba(30, 58, 95, 0.06)",
        card: "0 10px 30px -15px rgba(21, 42, 69, 0.12)"
      }
    }
  },
  plugins: []
};
export default config;
