"use client";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return <button className="theme-toggle" aria-label="Change colour theme">◐</button>;
  const dark = theme === "dark";
  return <button className="theme-toggle" onClick={() => setTheme(dark ? "light" : "dark")} aria-label="Toggle colour theme">
    {dark ? "☼ Light" : "◐ Dark"}
  </button>;
}
