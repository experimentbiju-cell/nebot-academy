/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [require("daisyui")],
  // Optional: specify which DaisyUI themes you want
  daisyui: {
    themes: ["light", "dark", "cupcake"],
  },
}