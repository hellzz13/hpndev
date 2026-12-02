import ThemeContext from "@/context/AppThemeContext";
import { useContext, useEffect } from "react";
import { RiMoonFill, RiSunFill } from "react-icons/ri";

const ThemeStorageKey = "hpndev-theme";
const Themes = { LIGHT: "light", DARK: "dark" } as const;

function SwitchThemeToggle() {
  const { theme, setTheme } = useContext(ThemeContext);
  const isDark = theme === Themes.DARK;
  const nextTheme = isDark ? Themes.LIGHT : Themes.DARK;

  useEffect(() => {
    let storedTheme: string | null = null;
    try {
      storedTheme = localStorage.getItem(ThemeStorageKey);
    } catch {
      // A preferência do sistema funciona mesmo com armazenamento bloqueado.
    }
    const savedTheme = storedTheme;
    const hasStoredTheme =
      savedTheme === Themes.LIGHT || savedTheme === Themes.DARK;
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    const initialTheme = hasStoredTheme
      ? savedTheme
      : prefersDark
        ? Themes.DARK
        : Themes.LIGHT;
    setTheme(initialTheme);
  }, [setTheme]);

  useEffect(() => {
    const hasResolvedTheme = theme === Themes.LIGHT || theme === Themes.DARK;
    if (!hasResolvedTheme) return;
    const root = document.documentElement;
    const wasDark = root.classList.contains("dark");
    root.classList.toggle("dark", isDark);
    return () => {
      root.classList.toggle("dark", wasDark);
    };
  }, [theme, isDark]);

  function changeTheme() {
    setTheme(nextTheme);
    try {
      localStorage.setItem(ThemeStorageKey, nextTheme);
    } catch {
      // A seleção continua válida durante a sessão.
    }
  }

  return (
    <button
      onClick={changeTheme}
      aria-label={isDark ? "Ativar tema claro" : "Ativar tema escuro"}
      className="cursor-pointer dark:text-gray-100 mr-10 lg:mr-0 w-8 h-8 flex justify-center items-center"
    >
      {isDark ? <RiSunFill size={24} /> : <RiMoonFill size={24} />}
    </button>
  );
}

export default SwitchThemeToggle;
