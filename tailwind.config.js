import ThemeConfig from "./theme.config.json";
import { createTheme } from "./theme/index.mjs";
import { createThemeUtilities } from "./theme/utilities.mjs";

const Theme = createTheme(ThemeConfig.palette);
/** @type {import('tailwindcss').Config} */
const Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: { extend: Theme },
  darkMode: "class",
  plugins: [
    function ({ addUtilities }) {
      addUtilities(createThemeUtilities(Theme.colors));
    },
  ],
};
export default Config;
