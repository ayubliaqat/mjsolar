/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "mj-blue": "#1e3d59", // Your primary theme color
        "mj-orange": "#f97316", // Optional: for hover or accents
      },
      boxShadow: {
        neumorphic: "8px 8px 16px #d1d9e6, -8px -8px 16px #ffffff",
        "neumorphic-hover": "4px 4px 12px #d1d9e6, -4px -4px 12px #ffffff",
      },
    },
  },
  plugins: [],
};
