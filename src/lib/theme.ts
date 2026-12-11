export type ConcreteScheme = "light" | "dark";
export type ColorSchemePreference = ConcreteScheme | "light dark";

export const COLOR_SCHEME_STORAGE_KEY = "color-scheme";

export function buildColorSchemeInitScript(
  storageKey: string = COLOR_SCHEME_STORAGE_KEY
): string {
  return `try{var s=localStorage.getItem(${JSON.stringify(storageKey)});if(s==="light"||s==="dark"){var m=document.querySelector('meta[name="color-scheme"]');if(m)m.content=s;}}catch(e){}`;
}

export interface ThemeAdapter {
  readStored(): string | null;
  writeStored(value: ConcreteScheme): void;
  clearStored(): void;
  prefersDark(): boolean;
  setMetaContent(value: ColorSchemePreference): void;
}

class BrowserThemeAdapter implements ThemeAdapter {
  readStored(): string | null {
    if (typeof window === "undefined") return null;
    try {
      return window.localStorage.getItem(COLOR_SCHEME_STORAGE_KEY);
    } catch {
      return null;
    }
  }

  writeStored(value: ConcreteScheme): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.setItem(COLOR_SCHEME_STORAGE_KEY, value);
    } catch {
      // Still apply to the document even if storage is unavailable
    }
  }

  clearStored(): void {
    if (typeof window === "undefined") return;
    try {
      window.localStorage.removeItem(COLOR_SCHEME_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  prefersDark(): boolean {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  }

  setMetaContent(value: ColorSchemePreference): void {
    if (typeof document === "undefined") return;
    const meta = document.querySelector<HTMLMetaElement>(
      'meta[name="color-scheme"]'
    );
    if (meta) {
      meta.content = value;
    }
  }
}

export class ThemeController {
  constructor(private readonly adapter: ThemeAdapter) {}

  getStoredScheme(): ConcreteScheme | null {
    const value = this.adapter.readStored();
    return value === "light" || value === "dark" ? value : null;
  }

  getSystemScheme(): ConcreteScheme {
    return this.adapter.prefersDark() ? "dark" : "light";
  }

  getResolvedScheme(): ConcreteScheme {
    return this.getStoredScheme() ?? this.getSystemScheme();
  }

  applyColorScheme(value: ColorSchemePreference): void {
    this.adapter.setMetaContent(value);
  }

  /**
   * Two-state toggle following modern dark-mode-toggle semantics:
   * - Target is the opposite of the currently rendered scheme.
   * - If target differs from system preference, persist it literally.
   * - If target matches system preference, clear stored value to resume following OS.
   */
  toggle(): ConcreteScheme {
    const rendered = this.getResolvedScheme();
    const target: ConcreteScheme = rendered === "dark" ? "light" : "dark";
    const system = this.getSystemScheme();

    if (target === system) {
      this.adapter.clearStored();
      this.applyColorScheme("light dark");
    } else {
      this.adapter.writeStored(target);
      this.applyColorScheme(target);
    }

    return target;
  }

  setExplicit(scheme: ColorSchemePreference): void {
    if (scheme === "light dark") {
      this.adapter.clearStored();
    } else {
      this.adapter.writeStored(scheme);
    }
    this.applyColorScheme(scheme);
  }

  syncFromStorage(): void {
    this.applyColorScheme(this.getStoredScheme() ?? "light dark");
  }
}

const defaultThemeController = new ThemeController(new BrowserThemeAdapter());

export const getStoredScheme = () => defaultThemeController.getStoredScheme();
export const getSystemScheme = () => defaultThemeController.getSystemScheme();
export const getResolvedScheme = () =>
  defaultThemeController.getResolvedScheme();
export const applyColorScheme = (value: ColorSchemePreference) =>
  defaultThemeController.applyColorScheme(value);
export const toggleColorScheme = () => defaultThemeController.toggle();
export const setExplicitColorScheme = (scheme: ColorSchemePreference) =>
  defaultThemeController.setExplicit(scheme);
export const syncColorSchemeFromStorage = () =>
  defaultThemeController.syncFromStorage();
