"use client";

import React, { useEffect } from "react";
import { useAppState } from "@/lib/store";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { theme, setTheme } = useAppState();

  useEffect(() => {
    // Check saved theme or default to clean light mode
    const savedTheme = localStorage.getItem("theme") as "dark" | "light" | null;
    const initialTheme = savedTheme || "light";
    
    // Set theme in store and document class
    setTheme(initialTheme);
  }, [setTheme]);

  return <>{children}</>;
}
