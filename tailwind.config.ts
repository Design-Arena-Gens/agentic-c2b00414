import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: {
          50: '#fdfbf7',
          100: '#faf6ed',
          200: '#f5edd5',
          300: '#eddcc0',
          400: '#e3c79a',
          500: '#d4af76',
        },
        gold: {
          300: '#f4d19b',
          400: '#e8c170',
          500: '#d4a853',
          600: '#b8903e',
        },
        sacred: {
          light: '#fffef9',
          warm: '#f8f5ed',
        }
      },
      fontFamily: {
        crimson: ['Crimson Text', 'serif'],
        lora: ['Lora', 'serif'],
      },
      boxShadow: {
        'warm': '0 4px 20px rgba(212, 175, 118, 0.15)',
        'warm-lg': '0 10px 40px rgba(212, 175, 118, 0.2)',
        'glow': '0 0 20px rgba(244, 209, 155, 0.4)',
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
};
export default config;
