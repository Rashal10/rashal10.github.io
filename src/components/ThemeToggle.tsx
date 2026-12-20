"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { type Theme, currentTheme, setTheme } from "./theme";

export function ThemeToggle() {
  const [theme, set] = useState<Theme>("light");
  useEffect(() => {
    set(currentTheme());
    const sync = () => set(currentTheme());
    addEventListener("theme:change", sync);
    return () => removeEventListener("theme:change", sync);
  }, []);
  const next = theme === "dark" ? "light" : "dark";
  return <button type="button" className="theme-toggle" aria-label={`Switch to ${next} mode`} title={`Switch to ${next} mode`}
    onClick={() => setTheme(next)}>
    {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
  </button>;
}
