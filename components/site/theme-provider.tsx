"use client";

import { useEffect } from "react";
import { themeStorageKey, useThemeStore } from "@/lib/theme";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const stored = window.localStorage.getItem(themeStorageKey);
    useThemeStore.getState().setTheme(stored ? (stored === "dark" ? "dark" : "light") : "dark");
  }, []);

  return <>{children}</>;
}
