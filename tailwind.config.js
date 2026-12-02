/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // Colores tomados del logo: negro profundo + dorado
        noche: { 950: "#080706", 900: "#0f0d0b", 800: "#17140f", 700: "#221d16", 600: "#2e271d" },
        oro: { DEFAULT: "#d8ab74", claro: "#f0d3a5", oscuro: "#9e7849" },
        crema: "#f3ebdf",
        primary: { DEFAULT: "#d8ab74", foreground: "#080706" },
        muted: { DEFAULT: "#17140f", foreground: "#b5a690" },
        border: "#3a3023", input: "#3a3023", ring: "#d8ab74",
        card: { DEFAULT: "#0f0d0b", foreground: "#f3ebdf" },
      },
      fontFamily: { display: ['"Alfa Slab One"', "Rockwell", "serif"], sans: ["Montserrat", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
}
