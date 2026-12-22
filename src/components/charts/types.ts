export type ChartTone =
  | "primary"
  | "accent"
  | "info"
  | "success"
  | "warning"
  | "destructive";

export const CHART_TONE_COLORS: Record<ChartTone, string> = {
  primary: "var(--chart-1)",
  accent: "var(--chart-5)",
  info: "var(--chart-2)",
  success: "var(--chart-3)",
  warning: "var(--chart-4)",
  destructive: "var(--destructive)",
};

export interface ChartSeriesConfig {
  key: string;
  label: string;
  tone?: ChartTone;
  color?: string;
  strokeWidth?: number;
  fillOpacity?: number;
}

export function resolveSeriesColor(
  tone?: ChartTone,
  color?: string,
): string {
  if (color) return color;
  if (tone) return CHART_TONE_COLORS[tone];
  return CHART_TONE_COLORS.primary;
}

export interface ChartTooltipEntry {
  name?: string;
  value?: number | string;
  dataKey?: string | number;
  color?: string;
}

export type ChartValueFormatter = (value: number, key?: string) => string;

export interface ChartDatum {
  label: string;
  [key: string]: string | number | undefined;
}

export interface PieChartDatum {
  name: string;
  value: number;
  tone?: ChartTone;
  color?: string;
}
