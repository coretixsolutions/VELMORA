"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";

type Theme = "ivory" | "forest" | "stone";

type Ctx = { theme: Theme; setTheme: (t: Theme) => void };

const ThemeContext = createContext<Ctx>({ theme: "ivory", setTheme: () => {} });

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>("ivory");
  useEffect(() => {
    const stored = (localStorage.getItem("velmora-theme") as Theme) || "ivory";
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setThemeState(stored);
    document.documentElement.setAttribute("data-theme", stored === "ivory" ? "" : stored);
  }, []);

  const setTheme = (t: Theme) => {
    setThemeState(t);
    localStorage.setItem("velmora-theme", t);
    if (t === "ivory") document.documentElement.removeAttribute("data-theme");
    else document.documentElement.setAttribute("data-theme", t);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);
