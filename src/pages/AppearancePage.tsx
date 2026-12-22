import { useState, type JSX } from "react";
import {
  Check,
  Code2,
  Monitor,
  Moon,
  Palette,
  RotateCcw,
  Sun,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ExportTokensDialog } from "@/features/appearance/components/ExportTokensDialog";
import { isValidHexColor } from "@/lib/color-utils";
import { useTheme } from "@/lib/theme";
import {
  BRAND_PRESETS,
  DEFAULT_SHELL_COLOR,
  SHELL_COLOR_PRESETS,
  type DensityPreset,
  type RadiusPreset,
  type ThemeMode,
} from "@/lib/theme-types";
import { toast } from "@/lib/toast";
import { cn } from "@/lib/utils";

/** Simplified Appearance page focused on essential theme controls + live dark container color picker. */
export function AppearancePage(): JSX.Element {
  const { t, i18n } = useTranslation("appearance");
  const isArabic = (i18n.resolvedLanguage ?? i18n.language ?? "ar").startsWith(
    "ar",
  );
  const {
    config,
    setMode,
    applyPreset,
    setCustomColors,
    setShellColor,
    setRadius,
    setDensity,
    resetTheme,
  } = useTheme();

  const [exportOpen, setExportOpen] = useState(false);
  const [shellHexInput, setShellHexInput] = useState(
    config.shellColor ?? DEFAULT_SHELL_COLOR,
  );
  const [primaryHexInput, setPrimaryHexInput] = useState(config.colors.primary);

  const activeShell = (config.shellColor ?? DEFAULT_SHELL_COLOR).toLowerCase();

  const handleReset = (): void => {
    resetTheme();
    setShellHexInput(DEFAULT_SHELL_COLOR);
    setPrimaryHexInput("#0071e3");
    toast.info(t("toast.reset"));
  };

  const handleShellHexChange = (raw: string): void => {
    setShellHexInput(raw);
    if (isValidHexColor(raw)) {
      setShellColor(raw);
    }
  };

  const handlePrimaryHexChange = (raw: string): void => {
    setPrimaryHexInput(raw);
    if (isValidHexColor(raw)) {
      setCustomColors({ primary: raw });
    }
  };

  const modeOptions: ReadonlyArray<{
    id: ThemeMode;
    label: string;
    icon: typeof Sun;
  }> = [
    { id: "light", label: isArabic ? "فاتح" : "Light", icon: Sun },
    { id: "dark", label: isArabic ? "داكن" : "Dark", icon: Moon },
    { id: "system", label: isArabic ? "النظام" : "System", icon: Monitor },
  ];

  const radiusOptions: ReadonlyArray<{ id: RadiusPreset; label: string }> = [
    { id: "sm", label: isArabic ? "حاد" : "Sharp" },
    { id: "md", label: isArabic ? "متوسط" : "Medium" },
    { id: "lg", label: isArabic ? "ناعم" : "Soft" },
    { id: "xl", label: isArabic ? "مستدير" : "Round" },
  ];

  const densityOptions: ReadonlyArray<{ id: DensityPreset; label: string }> = [
    { id: "comfortable", label: isArabic ? "مريح" : "Comfortable" },
    { id: "compact", label: isArabic ? "مدمج" : "Compact" },
  ];

  return (
    <div className="mx-auto max-w-[920px] min-w-0 space-y-6 pb-8">
      <PageHeader
        icon={Palette}
        title={t("page.title")}
        description={
          isArabic
            ? "تحكم سريع في ألوان النظام، لون الإطار الداكن، وضع السطوع، والكثافة."
            : "Essential controls for accent color, dark frame color, theme mode, and spacing."
        }
        actions={
          <>
            <Button
              type="button"
              variant="outline"
              size="sm"
              data-testid="reset-theme"
              onClick={handleReset}
              className="h-9 gap-1.5 rounded-[10px] text-xs"
            >
              <RotateCcw className="size-3.5" aria-hidden="true" />
              <span>{t("actions.reset")}</span>
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={() => setExportOpen(true)}
              className="h-9 gap-1.5 rounded-[10px] text-xs"
            >
              <Code2 className="size-3.5" aria-hidden="true" />
              <span>{t("actions.export")}</span>
            </Button>
          </>
        }
      />

      {/* 1. Dark Container / Shell Frame Color */}
      <Card className="rounded-2xl border-border/80 bg-card shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <CardHeader className="pb-4 text-start">
          <CardTitle className="text-base font-semibold">
            {isArabic ? "لون الإطار الداكن (الحاوية)" : "Dark Container Color"}
          </CardTitle>
          <CardDescription className="text-xs">
            {isArabic
              ? "يتحكم في لون القائمة الجانبية والشريط العلوي والإطار السفلي المحيط بلوحة التحكم."
              : "Controls the color of the sidebar, topbar, and outer frame surrounding the workspace."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-6">
            {SHELL_COLOR_PRESETS.map((preset) => {
              const selected = activeShell === preset.hex.toLowerCase();
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setShellColor(preset.hex);
                    setShellHexInput(preset.hex);
                  }}
                  className={cn(
                    "flex flex-col items-center gap-2 rounded-xl border p-2.5 text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    selected
                      ? "border-primary bg-primary/5"
                      : "border-border/70 hover:bg-muted/50",
                  )}
                >
                  <span
                    className="flex size-9 items-center justify-center rounded-full border border-white/15 shadow-xs"
                    style={{ backgroundColor: preset.hex }}
                  >
                    {selected ? (
                      <Check className="size-4 text-white" aria-hidden="true" />
                    ) : null}
                  </span>
                  <span className="text-[11px] font-medium text-foreground">
                    {isArabic ? preset.labelAr : preset.labelEn}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-border/60 pt-4">
            <label
              htmlFor="shell-color-picker"
              className="text-xs font-medium text-muted-foreground"
            >
              {isArabic ? "لون مخصص:" : "Custom color:"}
            </label>
            <input
              id="shell-color-picker"
              type="color"
              value={isValidHexColor(activeShell) ? activeShell : DEFAULT_SHELL_COLOR}
              onChange={(e) => {
                setShellColor(e.target.value);
                setShellHexInput(e.target.value);
              }}
              className="h-9 w-12 cursor-pointer rounded-lg border border-border bg-transparent p-0.5"
            />
            <Input
              dir="ltr"
              value={shellHexInput}
              onChange={(e) => handleShellHexChange(e.target.value)}
              placeholder="#14171f"
              className="h-9 w-32 rounded-[10px] font-mono-id text-xs"
            />
          </div>
        </CardContent>
      </Card>

      {/* 2. Brand Accent Color */}
      <Card className="rounded-2xl border-border/80 bg-card shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <CardHeader className="pb-4 text-start">
          <CardTitle className="text-base font-semibold">
            {isArabic ? "اللون الأساسي للنظام" : "Accent Color"}
          </CardTitle>
          <CardDescription className="text-xs">
            {isArabic
              ? "يُطبّق على الأزرار والروابط والمؤشرات النشطة."
              : "Applied to primary buttons, active states, and highlights."}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-wrap gap-2.5">
            {BRAND_PRESETS.map((preset) => {
              const selected = config.presetId === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  aria-pressed={selected}
                  title={preset.id}
                  onClick={() => {
                    applyPreset(preset.id);
                    setPrimaryHexInput(preset.primary);
                  }}
                  className={cn(
                    "inline-flex h-10 items-center gap-2 rounded-xl border px-3 text-xs font-medium capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    selected
                      ? "border-primary bg-primary/8 text-foreground"
                      : "border-border/70 text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                  )}
                >
                  <span
                    className="size-4 rounded-full shadow-xs"
                    style={{ backgroundColor: preset.primary }}
                  />
                  <span>{preset.id}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-border/60 pt-4">
            <label
              htmlFor="primary-color-picker"
              className="text-xs font-medium text-muted-foreground"
            >
              {isArabic ? "لون مخصص:" : "Custom accent:"}
            </label>
            <input
              id="primary-color-picker"
              type="color"
              value={
                isValidHexColor(config.colors.primary)
                  ? config.colors.primary
                  : "#0071e3"
              }
              onChange={(e) => {
                setCustomColors({ primary: e.target.value });
                setPrimaryHexInput(e.target.value);
              }}
              className="h-9 w-12 cursor-pointer rounded-lg border border-border bg-transparent p-0.5"
            />
            <Input
              dir="ltr"
              value={primaryHexInput}
              onChange={(e) => handlePrimaryHexChange(e.target.value)}
              placeholder="#0071e3"
              className="h-9 w-32 rounded-[10px] font-mono-id text-xs"
            />
          </div>
        </CardContent>
      </Card>

      {/* 3. Mode, Radius & Density */}
      <Card className="rounded-2xl border-border/80 bg-card shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <CardContent className="divide-y divide-border/60 p-6 py-2">
          {/* Mode */}
          <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-start">
              <p className="text-sm font-medium text-foreground">
                {isArabic ? "وضع العرض" : "Theme mode"}
              </p>
              <p className="text-xs text-muted-foreground">
                {isArabic ? "فاتح أو داكن أو حسب النظام." : "Light, dark, or match system."}
              </p>
            </div>
            <div className="inline-flex rounded-[10px] bg-muted/60 p-1">
              {modeOptions.map((opt) => {
                const Icon = opt.icon;
                const active = config.mode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setMode(opt.id)}
                    className={cn(
                      "inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-xs font-medium transition-colors",
                      active
                        ? "bg-card text-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <Icon className="size-3.5" aria-hidden="true" />
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Radius */}
          <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-start">
              <p className="text-sm font-medium text-foreground">
                {isArabic ? "انحناء الحواف" : "Corner radius"}
              </p>
              <p className="text-xs text-muted-foreground">
                {isArabic ? "شكل زوايا البطاقات والأزرار." : "Roundness of cards and controls."}
              </p>
            </div>
            <div className="inline-flex rounded-[10px] bg-muted/60 p-1">
              {radiusOptions.map((opt) => {
                const active = config.radius === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setRadius(opt.id)}
                    className={cn(
                      "h-8 rounded-lg px-3 text-xs font-medium transition-colors",
                      active
                        ? "bg-card text-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Density */}
          <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="text-start">
              <p className="text-sm font-medium text-foreground">
                {isArabic ? "الكثافة" : "Density"}
              </p>
              <p className="text-xs text-muted-foreground">
                {isArabic ? "المسافات الداخلية للجداول والصفحات." : "Spacing inside tables and views."}
              </p>
            </div>
            <div className="inline-flex rounded-[10px] bg-muted/60 p-1">
              {densityOptions.map((opt) => {
                const active = config.density === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setDensity(opt.id)}
                    className={cn(
                      "h-8 rounded-lg px-3 text-xs font-medium transition-colors",
                      active
                        ? "bg-card text-foreground shadow-xs"
                        : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </CardContent>
      </Card>

      <ExportTokensDialog open={exportOpen} onOpenChange={setExportOpen} />
    </div>
  );
}
