"use client";
import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import { PropsWithChildren, useEffect } from "react";

function SyncDarkClass() {
  const { theme, resolvedTheme } = useTheme();
  useEffect(() => {
    const root = document.documentElement;
    const isDark = (resolvedTheme ?? theme) === "dark";
    root.classList.toggle("dark", isDark);
  }, [theme, resolvedTheme]);
  return null;
}

export default function ThemeProvider({ children }: PropsWithChildren) {
  return (
    <NextThemesProvider attribute="class" defaultTheme="light" enableSystem>
      <SyncDarkClass />
      {children}
    </NextThemesProvider>
  );
}
