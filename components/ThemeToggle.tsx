// components/ThemeToggle.tsx
"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export function useThemeMode() {
  const [mode, setMode] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem("wavematch-theme") : null;
    if (stored === "light" || stored === "dark") setMode(stored);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.classList.toggle("dark", mode === "dark");
    localStorage.setItem("wavematch-theme", mode);
  }, [mode]);

  return { mode, setMode };
}

export function ThemeToggle({
  mode,
  setMode,
}: {
  mode: "dark" | "light";
  setMode: (m: "dark" | "light") => void;
}) {
  return (
    <button
      onClick={() => setMode(mode === "dark" ? "light" : "dark")}
      className="bg-surface-alt border border-line rounded-full p-2.5 text-ink flex items-center justify-center"
      aria-label="Toggle theme"
    >
      {mode === "dark" ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
