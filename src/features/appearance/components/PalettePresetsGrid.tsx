import type { JSX } from "react";
import { Check, SwatchBook } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/lib/toast";
import { useTheme } from "@/lib/theme";
import { BRAND_PRESETS, type BrandPalettePreset } from "@/lib/theme-types";
import { cn } from "@/lib/utils";

/** Responsive grid of curated brand color presets with instant live switching. */
export function PalettePresetsGrid(): JSX.Element {
  const { t } = useTranslation("appearance");
  const { config, applyPreset } = useTheme();

  const handleSelectPreset = (preset: BrandPalettePreset): void => {
    applyPreset(preset.id);
    const presetName = t(`presets.items.${preset.id}`);
    toast.info(t("presets.applied", { name: presetName }));
  };

  return (
    <section className="rounded-2xl border border-border/80 bg-card p-5 text-card-foreground shadow-xs">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <SwatchBook className="size-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 space-y-0.5 text-start">
            <h2 className="text-base font-semibold tracking-tight text-foreground">
              {t("presets.title")}
            </h2>
            <p className="text-xs text-muted-foreground">
              {t("presets.description")}
            </p>
          </div>
        </div>

        {config.presetId === "custom" ? (
          <Badge variant="outline" className="shrink-0">
            {t("presets.customBadge")}
          </Badge>
        ) : null}
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {BRAND_PRESETS.map((preset) => {
          const isActive = config.presetId === preset.id;
          const presetName = t(`presets.items.${preset.id}`);

          return (
            <button
              key={preset.id}
              type="button"
              data-testid={`preset-${preset.id}`}
              aria-pressed={isActive}
              onClick={() => handleSelectPreset(preset)}
              className={cn(
                "group relative flex flex-col gap-3 rounded-xl border p-3.5 text-start transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-card",
                isActive
                  ? "border-primary bg-primary/5 ring-1 ring-primary/30"
                  : "border-border/80 bg-background hover:border-primary/40 hover:bg-muted/30",
              )}
            >
              <div
                className="h-7 w-full rounded-lg shadow-inner"
                style={{
                  background: `linear-gradient(135deg, ${preset.brandDarker} 0%, ${preset.brandDark} 48%, ${preset.primary} 100%)`,
                }}
                aria-hidden="true"
              />

              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <div className="flex shrink-0 items-center -space-x-1.5 rtl:space-x-reverse">
                    <span
                      className="size-4 rounded-full border border-background shadow-xs"
                      style={{ backgroundColor: preset.primary }}
                      aria-hidden="true"
                    />
                    <span
                      className="size-4 rounded-full border border-background shadow-xs"
                      style={{ backgroundColor: preset.brandAccent }}
                      aria-hidden="true"
                    />
                  </div>
                  <span className="truncate text-sm font-medium text-foreground">
                    {presetName}
                  </span>
                </div>

                {isActive ? (
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-primary/15 px-2 py-0.5 text-[11px] font-semibold text-primary">
                    <Check className="size-3" aria-hidden="true" />
                    {t("presets.active")}
                  </span>
                ) : null}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
