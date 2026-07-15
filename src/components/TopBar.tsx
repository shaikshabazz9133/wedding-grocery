"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun, Languages, ChefHat } from "lucide-react";
import { useAppStore } from "@/lib/store";
import { tr } from "@/lib/i18n";

export function TopBar() {
  const lang = useAppStore((s) => s.lang);
  const toggleLang = useAppStore((s) => s.toggleLang);
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/40 bg-white/60 backdrop-blur-xl dark:border-white/10 dark:bg-maroon-950/60">
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-maroon-600 to-maroon-800 text-white shadow-soft">
            <ChefHat className="h-5 w-5" />
          </span>
          <span className="leading-tight">
            <span className="block text-base font-extrabold text-maroon-900 dark:text-maroon-50">
              {tr("appName", lang)}
            </span>
            <span className="block text-[11px] font-medium text-maroon-500 dark:text-maroon-300">
              {tr("appTagline", lang)}
            </span>
          </span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleLang}
            className="flex items-center gap-1.5 rounded-2xl bg-white/70 px-3 py-2 text-sm font-bold text-maroon-800 shadow-sm transition hover:bg-white dark:bg-white/10 dark:text-maroon-50 dark:hover:bg-white/20"
            aria-label="Toggle language"
          >
            <Languages className="h-4 w-4" />
            {lang === "te" ? "తెలుగు" : "EN"}
          </button>
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white/70 text-maroon-800 shadow-sm transition hover:bg-white dark:bg-white/10 dark:text-maroon-50 dark:hover:bg-white/20"
            aria-label="Toggle theme"
          >
            {mounted && theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
