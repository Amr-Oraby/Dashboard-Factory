export type ThemeMode = "light" | "dark" | "system";
export type ResolvedThemeMode = "light" | "dark";
export type RadiusPreset = "sm" | "md" | "lg" | "xl";
export type SidebarVariant = "brand" | "surface";
export type DensityPreset = "comfortable" | "compact";

export type BrandPresetId =
  | "cupertino"
  | "indigo"
  | "burgundy"
  | "emerald"
  | "ocean"
  | "amber"
  | "plum"
  | "custom";

export interface ThemeColors {
  primary: string;
  brandAccent: string;
}

export interface BrandPalettePreset {
  id: Exclude<BrandPresetId, "custom">;
  primary: string;
  brandAccent: string;
  darkPrimary: string;
  darkAccent: string;
  brandDark: string;
  brandDarker: string;
}

export interface ThemeConfig {
  version: 1;
  mode: ThemeMode;
  presetId: BrandPresetId;
  colors: ThemeColors;
  shellColor?: string;
  radius: RadiusPreset;
  sidebarVariant: SidebarVariant;
  density: DensityPreset;
}

export interface ShellColorPreset {
  id: string;
  labelEn: string;
  labelAr: string;
  hex: string;
}

export const SHELL_COLOR_PRESETS: readonly ShellColorPreset[] = [
  { id: "obsidian", labelEn: "Obsidian", labelAr: "أوبسيديان", hex: "#14171f" },
  { id: "midnight", labelEn: "Midnight", labelAr: "منتصف الليل", hex: "#0f172a" },
  { id: "charcoal", labelEn: "Charcoal", labelAr: "فحمي", hex: "#18181b" },
  { id: "espresso", labelEn: "Espresso", labelAr: "إسبريسو", hex: "#1c1411" },
  { id: "forest", labelEn: "Forest", labelAr: "غابة", hex: "#0e1a15" },
  { id: "plum", labelEn: "Plum", labelAr: "برقوقي", hex: "#1b1026" },
] as const;

export const DEFAULT_SHELL_COLOR = "#14171f";

export const RADIUS_VALUES: Record<RadiusPreset, string> = {
  sm: "0.5rem",
  md: "0.75rem",
  lg: "0.875rem",
  xl: "1.125rem",
};

export const BRAND_PRESETS: readonly BrandPalettePreset[] = [
  {
    id: "cupertino",
    primary: "#0071e3",
    brandAccent: "#2997ff",
    darkPrimary: "#2997ff",
    darkAccent: "#64b5ff",
    brandDark: "#0b1c36",
    brandDarker: "#060f1f",
  },
  {
    id: "indigo",
    primary: "#4338ca",
    brandAccent: "#818cf8",
    darkPrimary: "#6366f1",
    darkAccent: "#a5b4fc",
    brandDark: "#141136",
    brandDarker: "#0a081f",
  },
  {
    id: "burgundy",
    primary: "#550b30",
    brandAccent: "#b96d91",
    darkPrimary: "#b84a7c",
    darkAccent: "#e07aa7",
    brandDark: "#250515",
    brandDarker: "#100208",
  },
  {
    id: "emerald",
    primary: "#047857",
    brandAccent: "#34d399",
    darkPrimary: "#10b981",
    darkAccent: "#6ee7b7",
    brandDark: "#05251b",
    brandDarker: "#02130e",
  },
  {
    id: "ocean",
    primary: "#0369a1",
    brandAccent: "#38bdf8",
    darkPrimary: "#0ea5e9",
    darkAccent: "#7dd3fc",
    brandDark: "#071d2e",
    brandDarker: "#03101a",
  },
  {
    id: "amber",
    primary: "#b45309",
    brandAccent: "#f59e0b",
    darkPrimary: "#d97706",
    darkAccent: "#fbbf24",
    brandDark: "#261404",
    brandDarker: "#140a02",
  },
  {
    id: "plum",
    primary: "#6d28d9",
    brandAccent: "#a78bfa",
    darkPrimary: "#8b5cf6",
    darkAccent: "#c4b5fd",
    brandDark: "#1c0e38",
    brandDarker: "#0e061f",
  },
] as const;

export const DEFAULT_THEME_CONFIG: ThemeConfig = {
  version: 1,
  mode: "light",
  presetId: "cupertino",
  colors: {
    primary: "#0071e3",
    brandAccent: "#2997ff",
  },
  shellColor: DEFAULT_SHELL_COLOR,
  radius: "lg",
  sidebarVariant: "surface",
  density: "comfortable",
};

export const THEME_STORAGE_KEY = "dashboard_factory_theme_v1";
