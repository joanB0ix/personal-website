export type ColorSchemePreference = "light" | "dark" | "light dark";

const STORAGE_KEY = "color-scheme";

function getMetaElement(): HTMLMetaElement | null {
  if (typeof document === "undefined") return null;
  return document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
}

export function getStoredScheme(): "light" | "dark" | null {
  if (typeof window === "undefined") return null;
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

export function getSystemScheme(): "light" | "dark" {
  if (typeof window === "undefined") return "light";
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function getResolvedScheme(): "light" | "dark" {
  return getStoredScheme() ?? getSystemScheme();
}

export function applyColorScheme(value: ColorSchemePreference): void {
  const meta = getMetaElement();
  if (meta) {
    meta.content = value;
  }
}

/**
 * Two-state toggle following modern dark-mode-toggle semantics:
 * - Target is the opposite of the currently rendered scheme.
 * - If target differs from system preference, store it literally.
 * - If target matches system preference, remove stored value so the site follows the OS again.
 */
export function toggleColorScheme(): "light" | "dark" {
  const rendered = getResolvedScheme();
  const target: "light" | "dark" = rendered === "dark" ? "light" : "dark";
  const system = getSystemScheme();

  try {
    if (target === system) {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, target);
    }
  } catch {
    // Still apply to the document even if storage is unavailable
  }

  applyColorScheme(target === system ? "light dark" : target);
  return target;
}

export function setExplicitColorScheme(scheme: ColorSchemePreference): void {
  try {
    if (scheme === "light dark") {
      window.localStorage.removeItem(STORAGE_KEY);
    } else {
      window.localStorage.setItem(STORAGE_KEY, scheme);
    }
  } catch {
    // Ignore storage errors
  }
  applyColorScheme(scheme);
}

export function syncColorSchemeFromStorage(): void {
  const stored = getStoredScheme();
  applyColorScheme(stored ?? "light dark");
}
