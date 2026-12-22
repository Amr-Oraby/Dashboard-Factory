import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type JSX,
  type ReactNode,
} from "react";
import { derivePaletteTokens, normalizeHex } from "./color-utils";
import {
  BRAND_PRESETS,
  DEFAULT_THEME_CONFIG,
  RADIUS_VALUES,
  THEME_STORAGE_KEY,
  type BrandPresetId,
  type DensityPreset,
  type RadiusPreset,
  type ResolvedThemeMode,
  type SidebarVariant,
  type ThemeColors,
  type ThemeConfig,
  type ThemeMode,
} from "./theme-types";

export interface ThemeContextValue {
  config: ThemeConfig;
  resolvedMode: ResolvedThemeMode;
  setMode: (mode: ThemeMode) => void;
  toggleMode: () => void;
  applyPreset: (presetId: Exclude<BrandPresetId, "custom">) => void;
  setCustomColors: (colors: Partial<ThemeColors>) => void;
  setRadius: (radius: RadiusPreset) => void;
  setSidebarVariant: (variant: SidebarVariant) => void;
  setDensity: (density: DensityPreset) => void;
  resetTheme: () => void;
}

const VALID_MODES = new Set<ThemeMode>(["light", "dark", "system"]);
const VALID_SIDEBAR_VARIANTS = new Set<SidebarVariant>(["brand", "surface"]);
const VALID_DENSITIES = new Set<DensityPreset>(["comfortable", "compact"]);
const VALID_PRESETS = new Set<BrandPresetId>([
  ...BRAND_PRESETS.map((preset) => preset.id),
  "custom",
]);

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getSystemThemeMode(): ResolvedThemeMode {
  if (typeof window === "undefined" || !window.matchMedia) {
    return "light";
  }

  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function readStoredThemeConfig(): ThemeConfig {
  if (typeof window === "undefined") {
    return DEFAULT_THEME_CONFIG;
  }

  try {
    const raw = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (!raw) {
      return DEFAULT_THEME_CONFIG;
    }

    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      return DEFAULT_THEME_CONFIG;
    }

    const record = parsed as Record<string, unknown>;
    const mode =
      typeof record.mode === "string" && VALID_MODES.has(record.mode as ThemeMode)
        ? (record.mode as ThemeMode)
        : DEFAULT_THEME_CONFIG.mode;

    const presetId =
      typeof record.presetId === "string" &&
      VALID_PRESETS.has(record.presetId as BrandPresetId)
        ? (record.presetId as BrandPresetId)
        : DEFAULT_THEME_CONFIG.presetId;

    const rawColors =
      record.colors && typeof record.colors === "object"
        ? (record.colors as Record<string, unknown>)
        : {};

    const primary =
      typeof rawColors.primary === "string"
        ? normalizeHex(rawColors.primary)
        : DEFAULT_THEME_CONFIG.colors.primary;
    const brandAccent =
      typeof rawColors.brandAccent === "string"
        ? normalizeHex(rawColors.brandAccent)
        : DEFAULT_THEME_CONFIG.colors.brandAccent;

    const radius =
      typeof record.radius === "string" && record.radius in RADIUS_VALUES
        ? (record.radius as RadiusPreset)
        : DEFAULT_THEME_CONFIG.radius;

    const sidebarVariant =
      typeof record.sidebarVariant === "string" &&
      VALID_SIDEBAR_VARIANTS.has(record.sidebarVariant as SidebarVariant)
        ? (record.sidebarVariant as SidebarVariant)
        : DEFAULT_THEME_CONFIG.sidebarVariant;

    const density =
      typeof record.density === "string" &&
      VALID_DENSITIES.has(record.density as DensityPreset)
        ? (record.density as DensityPreset)
        : DEFAULT_THEME_CONFIG.density;

    return {
      version: 1,
      mode,
      presetId,
      colors: { primary, brandAccent },
      radius,
      sidebarVariant,
      density,
    };
  } catch {
    return DEFAULT_THEME_CONFIG;
  }
}

function applyThemeToDocument(
  config: ThemeConfig,
  resolvedMode: ResolvedThemeMode,
): void {
  if (typeof document === "undefined") {
    return;
  }

  const root = document.documentElement;
  root.classList.toggle("dark", resolvedMode === "dark");
  root.setAttribute("data-density", config.density);
  root.setAttribute("data-sidebar", config.sidebarVariant);

  const tokens = derivePaletteTokens(config)[resolvedMode];
  for (const [token, value] of Object.entries(tokens)) {
    root.style.setProperty(token, value);
  }
}

export function ThemeProvider({
  children,
}: {
  children: ReactNode;
}): JSX.Element {
  const [config, setConfig] = useState<ThemeConfig>(readStoredThemeConfig);
  const [systemMode, setSystemMode] = useState<ResolvedThemeMode>(
    getSystemThemeMode,
  );

  const resolvedMode: ResolvedThemeMode =
    config.mode === "system" ? systemMode : config.mode;

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) {
      return;
    }

    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const handleChange = (event: MediaQueryListEvent): void => {
      setSystemMode(event.matches ? "dark" : "light");
    };

    setSystemMode(mediaQuery.matches ? "dark" : "light");

    if (config.mode !== "system") {
      return;
    }

    mediaQuery.addEventListener("change", handleChange);
    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, [config.mode]);

  useEffect(() => {
    applyThemeToDocument(config, resolvedMode);
  }, [config, resolvedMode]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota or private browsing errors
    }
  }, [config]);

  const setMode = useCallback((mode: ThemeMode) => {
    setConfig((prev) => ({ ...prev, mode }));
  }, []);

  const toggleMode = useCallback(() => {
    setConfig((prev) => {
      const currentResolved = prev.mode === "system" ? systemMode : prev.mode;
      return {
        ...prev,
        mode: currentResolved === "dark" ? "light" : "dark",
      };
    });
  }, [systemMode]);

  const applyPreset = useCallback(
    (presetId: Exclude<BrandPresetId, "custom">) => {
      const preset = BRAND_PRESETS.find((item) => item.id === presetId);
      if (!preset) {
        return;
      }

      setConfig((prev) => ({
        ...prev,
        presetId: preset.id,
        colors: {
          primary: preset.primary,
          brandAccent: preset.brandAccent,
        },
      }));
    },
    [],
  );

  const setCustomColors = useCallback((colors: Partial<ThemeColors>) => {
    setConfig((prev) => ({
      ...prev,
      presetId: "custom",
      colors: {
        primary: colors.primary
          ? normalizeHex(colors.primary)
          : prev.colors.primary,
        brandAccent: colors.brandAccent
          ? normalizeHex(colors.brandAccent)
          : prev.colors.brandAccent,
      },
    }));
  }, []);

  const setRadius = useCallback((radius: RadiusPreset) => {
    setConfig((prev) => ({ ...prev, radius }));
  }, []);

  const setSidebarVariant = useCallback((sidebarVariant: SidebarVariant) => {
    setConfig((prev) => ({ ...prev, sidebarVariant }));
  }, []);

  const setDensity = useCallback((density: DensityPreset) => {
    setConfig((prev) => ({ ...prev, density }));
  }, []);

  const resetTheme = useCallback(() => {
    setConfig(DEFAULT_THEME_CONFIG);
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      config,
      resolvedMode,
      setMode,
      toggleMode,
      applyPreset,
      setCustomColors,
      setRadius,
      setSidebarVariant,
      setDensity,
      resetTheme,
    }),
    [
      config,
      resolvedMode,
      setMode,
      toggleMode,
      applyPreset,
      setCustomColors,
      setRadius,
      setSidebarVariant,
      setDensity,
      resetTheme,
    ],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }

  return context;
}
