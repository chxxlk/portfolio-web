import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],

  theme: {
    extend: {
      colors: {
        background: "#0a0a0a",
        foreground: "#f5f5f5",

        primary: "#8be9fd",
        secondary: "#ff79c6",

        pixel: {
          dark: "#121212",
          light: "#f8f8f2",
          blue: "#8be9fd",
          pink: "#ff79c6",
          green: "#50fa7b",
          yellow: "#f1fa8c",
        },
      },

      boxShadow: {
        pixel: "4px 4px 0px #000",
      },

      borderRadius: {
        pixel: "0px",
      },

      spacing: {
        18: "4.5rem",
      },

      animation: {
        float: "float 3s ease-in-out infinite",
        blink: "blink 1s step-end infinite",
      },

      keyframes: {
        float: {
          "0%, 100%": {
            transform: "translateY(0px)",
          },
          "50%": {
            transform: "translateY(-8px)",
          },
        },

        blink: {
          "50%": {
            opacity: "0",
          },
        },
      },
    },
  },

  plugins: [],
};

export default config;
