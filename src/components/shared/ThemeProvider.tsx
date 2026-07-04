"use client";

import React, { useEffect } from "react";
import { useAppState } from "@/lib/store";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { theme, setTheme } = useAppState();

  useEffect(() => {
    // Check local storage or user prefers-color-scheme
    const savedTheme = localStorage.getItem("theme") as "dark" | "light" | null;
    const systemPrefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    
    const initialTheme = savedTheme || (systemPrefersDark ? "dark" : "light");
    
    // Set theme in store and document class
    setTheme(initialTheme);
  }, [setTheme]);

  return <>{children}</>;
}
