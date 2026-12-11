"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import {
  COLOR_SCHEME_STORAGE_KEY,
  syncColorSchemeFromStorage,
  toggleColorScheme,
} from "@/lib/theme";

export function ThemeToggle() {
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === COLOR_SCHEME_STORAGE_KEY || event.key === null) {
        syncColorSchemeFromStorage();
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  return (
    <button
      type="button"
      onClick={() => toggleColorScheme()}
      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border bg-bg-subtle/60 text-fg-muted transition-colors hover:border-border-strong hover:text-fg"
      title="Toggle color theme"
    >
      <span className="theme-icon-to-light items-center justify-center">
        <Sun className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="sr-only">Switch to light theme</span>
      </span>
      <span className="theme-icon-to-dark items-center justify-center">
        <Moon className="h-3.5 w-3.5" aria-hidden="true" />
        <span className="sr-only">Switch to dark theme</span>
      </span>
    </button>
  );
}
