import {
  BRAND_PRESETS,
  DEFAULT_THEME_CONFIG,
  RADIUS_VALUES,
  type ThemeConfig,
} from "./theme-types";

export interface RgbColor {
  r: number;
  g: number;
  b: number;
}

const HEX_COLOR_PATTERN = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

export function isValidHexColor(hex: string): boolean {
  return HEX_COLOR_PATTERN.test(hex.trim());
}

export function normalizeHex(hex: string): string {
  const trimmed = hex.trim();
  if (!isValidHexColor(trimmed)) {
    return DEFAULT_THEME_CONFIG.colors.primary;
  }

  const raw = trimmed.slice(1).toLowerCase();
  if (raw.length === 3) {
    return `#${raw[0]}${raw[0]}${raw[1]}${raw[1]}${raw[2]}${raw[2]}`;
  }

  return `#${raw}`;
}

export function hexToRgb(hex: string): RgbColor | null {
  if (!isValidHexColor(hex)) {
    return null;
  }

  const normalized = normalizeHex(hex).slice(1);
  const r = Number.parseInt(normalized.slice(0, 2), 16);
  const g = Number.parseInt(normalized.slice(2, 4), 16);
  const b = Number.parseInt(normalized.slice(4, 6), 16);

  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) {
    return null;
  }

  return { r, g, b };
}

function rgbToHex({ r, g, b }: RgbColor): string {
  const clamp = (value: number): number =>
    Math.min(255, Math.max(0, Math.round(value)));
  const toHex = (value: number): string =>
    clamp(value).toString(16).padStart(2, "0");
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

export function mixHex(hexA: string, hexB: string, weightA: number): string {
  const rgbA = hexToRgb(hexA);
  const rgbB = hexToRgb(hexB);

  if (!rgbA || !rgbB) {
    return normalizeHex(hexA);
  }

  const clampedWeight = Math.min(1, Math.max(0, weightA));
  const weightB = 1 - clampedWeight;

  return rgbToHex({
    r: rgbA.r * clampedWeight + rgbB.r * weightB,
    g: rgbA.g * clampedWeight + rgbB.g * weightB,
    b: rgbA.b * clampedWeight + rgbB.b * weightB,
  });
}

function toLinearChannel(channel: number): number {
  const srgb = channel / 255;
  return srgb <= 0.03928
    ? srgb / 12.92
    : Math.pow((srgb + 0.055) / 1.055, 2.4);
}

export function getContrastForeground(hex: string): "#ffffff" | "#0f172a" {
  const rgb = hexToRgb(hex);
  if (!rgb) {
    return "#ffffff";
  }

  const luminance =
    0.2126 * toLinearChannel(rgb.r) +
    0.7152 * toLinearChannel(rgb.g) +
    0.0722 * toLinearChannel(rgb.b);

  const contrastWithWhite = (1.0 + 0.05) / (luminance + 0.05);
  const contrastWithDark = (luminance + 0.05) / (0.015 + 0.05);

  return contrastWithWhite >= contrastWithDark ? "#ffffff" : "#0f172a";
}

export function derivePaletteTokens(config: ThemeConfig): {
  light: Record<string, string>;
  dark: Record<string, string>;
} {
  const preset =
    config.presetId !== "custom"
      ? BRAND_PRESETS.find((item) => item.id === config.presetId)
      : undefined;

  const lightPrimary = preset
    ? preset.primary
    : normalizeHex(config.colors.primary);
  const lightAccent = preset
    ? preset.brandAccent
    : normalizeHex(config.colors.brandAccent);

  const darkPrimary = preset
    ? preset.darkPrimary
    : mixHex(lightPrimary, "#ffffff", 0.68);
  const darkAccent = preset
    ? preset.darkAccent
    : mixHex(lightAccent, "#ffffff", 0.65);

  const brandDark = preset ? preset.brandDark : mixHex(lightPrimary, "#020617", 0.28);
  const brandDarker = preset
    ? preset.brandDarker
    : mixHex(lightPrimary, "#020617", 0.14);

  const lightGradientEnd = mixHex(lightPrimary, brandDark, 0.88);
  const darkGradientEnd = mixHex(darkPrimary, brandDark, 0.55);

  const radius = RADIUS_VALUES[config.radius];

  const light: Record<string, string> = {
    "--primary": lightPrimary,
    "--primary-foreground": getContrastForeground(lightPrimary),
    "--brand-accent": lightAccent,
    "--brand-dark": brandDark,
    "--brand-darker": brandDarker,
    "--brand-gradient": `linear-gradient(135deg, ${brandDarker} 0%, ${brandDark} 48%, ${lightGradientEnd} 100%)`,
    "--ring": lightPrimary,
    "--accent": mixHex(lightPrimary, "#f8fafc", 0.1),
    "--accent-foreground": mixHex(lightPrimary, "#0f172a", 0.88),
    "--radius": radius,
  };

  const dark: Record<string, string> = {
    "--primary": darkPrimary,
    "--primary-foreground": getContrastForeground(darkPrimary),
    "--brand-accent": darkAccent,
    "--brand-dark": brandDark,
    "--brand-darker": brandDarker,
    "--brand-gradient": `linear-gradient(135deg, ${brandDarker} 0%, ${brandDark} 48%, ${darkGradientEnd} 100%)`,
    "--ring": mixHex(darkPrimary, "#ffffff", 0.85),
    "--accent": mixHex(darkPrimary, "#0b1120", 0.26),
    "--accent-foreground": mixHex(darkAccent, "#ffffff", 0.55),
    "--radius": radius,
  };

  return { light, dark };
}

function formatTokenBlock(tokens: Record<string, string>): string {
  return Object.entries(tokens)
    .map(([key, value]) => `  ${key}: ${value};`)
    .join("\n");
}

export function generateThemeCssSnippet(config: ThemeConfig): string {
  const { light, dark } = derivePaletteTokens(config);

  return [
    `:root {`,
    formatTokenBlock(light),
    `}`,
    ``,
    `.dark {`,
    formatTokenBlock(dark),
    `}`,
  ].join("\n");
}
