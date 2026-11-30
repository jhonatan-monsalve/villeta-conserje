import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      /*
       * Paleta de marca (5 colores, regla 60-30-10):
       *  1. Crema Hacienda #F8F6F3  → fondos (60 %)
       *  2. Verde Bosque   #2C5F4F  → color de marca (30 %)
       *  3. Dorado Champán #C9A961  → solo acciones y acentos (10 %). Nunca como texto sobre fondo claro:
       *                               para eso usar gold-dark #8A6D2F (contraste 4.5:1)
       *  4. Verde Noche    #10221A  → títulos, fondos oscuros y texto sobre dorado
       *  5. Gris Carbón    #3A3A3A  → texto de párrafos
       * Colores funcionales permitidos: whatsapp, airbnb y rojo de alertas.
       */
      colors: {
        background: {
          DEFAULT: "#F8F6F3",
          dark: "#10221a",
        },
        foreground: {
          DEFAULT: "#3A3A3A",
          dark: "#F8F6F3",
        },
        primary: {
          DEFAULT: "#2C5F4F",
          light: "#3D7A65",
          dark: "#10221a",
        },
        gold: {
          DEFAULT: "#C9A961",
          light: "#D4B97D",
          dark: "#8A6D2F",
        },
        surface: {
          light: "#F8F6F3",
          dark: "#10221a",
        },
        text: {
          main: "#10221a",
          sub: "#3A3A3A",
          light: "#F8F6F3",
        },
        whatsapp: {
          DEFAULT: "#25D366",
          dark: "#128C7E",
        },
        airbnb: "#FF385C",
        border: {
          DEFAULT: "#E5E5E5",
          dark: "rgba(255, 255, 255, 0.1)",
        },
      },
      fontFamily: {
        display: ["var(--font-playfair)", "serif"],
        sans: ["var(--font-montserrat)", "sans-serif"],
      },
    },
  },
  plugins: [],
  darkMode: 'class',
};
export default config;
