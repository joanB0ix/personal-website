import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  COLOR_SCHEME_STORAGE_KEY,
  ThemeController,
  applyColorScheme,
  buildColorSchemeInitScript,
  getResolvedScheme,
  getStoredScheme,
  getSystemScheme,
  setExplicitColorScheme,
  syncColorSchemeFromStorage,
  toggleColorScheme,
  type ColorSchemePreference,
  type ConcreteScheme,
  type ThemeAdapter,
} from "@/lib/theme";

function createFakeAdapter(initial?: {
  stored?: string | null;
  prefersDark?: boolean;
}) {
  let stored: string | null = initial?.stored ?? null;
  let prefersDark = initial?.prefersDark ?? false;
  let metaContent: ColorSchemePreference = "light dark";

  const adapter: ThemeAdapter = {
    readStored: () => stored,
    writeStored: (val: ConcreteScheme) => {
      stored = val;
    },
    clearStored: () => {
      stored = null;
    },
    prefersDark: () => prefersDark,
    setMetaContent: (val: ColorSchemePreference) => {
      metaContent = val;
    },
  };

  return {
    adapter,
    getState: () => ({ stored, prefersDark, metaContent }),
    setSystemDark: (dark: boolean) => {
      prefersDark = dark;
    },
  };
}

describe("ThemeController", () => {
  it("resolves system preference when storage is empty or invalid", () => {
    const fake = createFakeAdapter({ stored: "invalid", prefersDark: true });
    const ctrl = new ThemeController(fake.adapter);

    expect(ctrl.getStoredScheme()).toBeNull();
    expect(ctrl.getSystemScheme()).toBe("dark");
    expect(ctrl.getResolvedScheme()).toBe("dark");
  });

  it("toggles to opposite of rendered scheme and clears storage when returning to OS preference", () => {
    const fake = createFakeAdapter({ stored: null, prefersDark: false });
    const ctrl = new ThemeController(fake.adapter);

    // OS is light -> toggle stores dark
    expect(ctrl.toggle()).toBe("dark");
    expect(fake.getState().stored).toBe("dark");
    expect(fake.getState().metaContent).toBe("dark");

    // OS switches to dark -> stored dark stays intact until user toggles
    fake.setSystemDark(true);
    expect(ctrl.getResolvedScheme()).toBe("dark");

    // OS returns to light -> toggling back to light clears storage to resume following OS
    fake.setSystemDark(false);
    expect(ctrl.toggle()).toBe("light");
    expect(fake.getState().stored).toBeNull();
    expect(fake.getState().metaContent).toBe("light dark");
  });

  it("supports explicit scheme setting and syncing from storage", () => {
    const fake = createFakeAdapter({ stored: null, prefersDark: false });
    const ctrl = new ThemeController(fake.adapter);

    ctrl.setExplicit("dark");
    expect(fake.getState().stored).toBe("dark");
    expect(fake.getState().metaContent).toBe("dark");

    ctrl.setExplicit("light dark");
    expect(fake.getState().stored).toBeNull();
    expect(fake.getState().metaContent).toBe("light dark");

    ctrl.setExplicit("light");
    ctrl.syncFromStorage();
    expect(fake.getState().metaContent).toBe("light");
  });
});

describe("browser theme module exports", () => {
  beforeEach(() => {
    document.head.innerHTML = `<meta name="color-scheme" content="light dark" />`;
    window.localStorage.clear();
  });

  it("reads, toggles, sets, and syncs via the browser DOM and localStorage", () => {
    expect(getStoredScheme()).toBeNull();
    expect(getSystemScheme()).toBe("light");
    expect(getResolvedScheme()).toBe("light");

    expect(toggleColorScheme()).toBe("dark");
    expect(window.localStorage.getItem(COLOR_SCHEME_STORAGE_KEY)).toBe("dark");
    expect(
      document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')?.content
    ).toBe("dark");

    setExplicitColorScheme("light dark");
    expect(window.localStorage.getItem(COLOR_SCHEME_STORAGE_KEY)).toBeNull();

    applyColorScheme("light");
    expect(
      document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')?.content
    ).toBe("light");

    window.localStorage.setItem(COLOR_SCHEME_STORAGE_KEY, "dark");
    syncColorSchemeFromStorage();
    expect(
      document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]')?.content
    ).toBe("dark");
  });

  it("gracefully handles localStorage throwing SecurityError", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new Error("blocked");
    });
    vi.spyOn(Storage.prototype, "removeItem").mockImplementation(() => {
      throw new Error("blocked");
    });

    expect(getStoredScheme()).toBeNull();
    expect(() => setExplicitColorScheme("dark")).not.toThrow();
    expect(() => setExplicitColorScheme("light dark")).not.toThrow();
  });

  it("builds inline FOUC-prevention script referencing COLOR_SCHEME_STORAGE_KEY", () => {
    const script = buildColorSchemeInitScript();
    expect(script).toContain(JSON.stringify(COLOR_SCHEME_STORAGE_KEY));
    expect(script).toContain(`meta[name="color-scheme"]`);
  });
});
