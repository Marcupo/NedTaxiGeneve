import { useEffect, useState } from "react";

export function useDarkMode(): readonly [
  boolean,
  React.Dispatch<React.SetStateAction<boolean>>,
] {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("theme");
      if (stored) return stored === "dark";
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  useEffect(() => {
    const root = document.documentElement;
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (e: MediaQueryListEvent): void => {
      setIsDark(e.matches);
    };
    mediaQuery.addEventListener("change", handleChange);
    if (isDark) {
      root.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, [isDark]);

  return [isDark, setIsDark] as const;
}
