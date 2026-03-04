"use client";

import { useEffect, useState } from "react";

type ThemeMode = "light" | "dark";

const STORAGE_KEY = "simhair-theme";

export function ThemeToggle() {
  const [theme, setTheme] = useState<ThemeMode>("light");

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY) as ThemeMode | null;
    const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const current = saved ?? (systemDark ? "dark" : "light");

    setTheme(current);
    document.documentElement.setAttribute("data-theme", current);
  }, []);

  function toggle() {
    const nextTheme: ThemeMode = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem(STORAGE_KEY, nextTheme);
  }

  return (
    <button
      onClick={toggle}
      className="h-11 min-w-11 rounded-xl border border-[var(--border)] px-3 text-sm font-semibold text-[var(--text)]"
      type="button"
      aria-label="Changer le thème"
    >
      {theme === "light" ? "🌙 Nuit" : "☀️ Jour"}
    </button>
  );
}
