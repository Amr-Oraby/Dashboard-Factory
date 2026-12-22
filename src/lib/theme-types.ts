export type ThemeMode = "light" | "dark" | "system";
export type ResolvedThemeMode = "light" | "dark";
export type RadiusPreset = "sm" | "md" | "lg" | "xl";
export type SidebarVariant = "brand" | "surface";
export type DensityPreset = "comfortable" | "compact";

export type BrandPresetId =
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
  radius: RadiusPreset;
  sidebarVariant: SidebarVariant;
  density: DensityPreset;
}

export const RADIUS_VALUES: Record<RadiusPreset, string> = {
  sm: "0.5rem",
  md: "0.625rem",
  lg: "0.75rem",
  xl: "1rem",
};

export const BRAND_PRESETS: readonly BrandPalettePreset[] = [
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
  presetId: "indigo",
  colors: {
    primary: "#4338ca",
    brandAccent: "#818cf8",
  },
  radius: "lg",
  sidebarVariant: "brand",
  density: "comfortable",
};

export const THEME_STORAGE_KEY = "dashboard_factory_theme_v1";
