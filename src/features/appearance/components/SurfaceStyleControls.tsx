import type { JSX } from "react";
import {
  LayoutGrid,
  Monitor,
  Moon,
  PanelLeft,
  SlidersHorizontal,
  Sun,
  type LucideIcon,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { useTheme } from "@/lib/theme";
import {
  RADIUS_VALUES,
  type DensityPreset,
  type RadiusPreset,
  type SidebarVariant,
  type ThemeMode,
} from "@/lib/theme-types";
import { cn } from "@/lib/utils";

interface ModeOption {
  id: ThemeMode;
  icon: LucideIcon;
}

const MODE_OPTIONS: readonly ModeOption[] = [
  { id: "light", icon: Sun },
  { id: "dark", icon: Moon },
  { id: "system", icon: Monitor },
] as const;

const RADIUS_OPTIONS: readonly RadiusPreset[] = ["sm", "md", "lg", "xl"] as const;

const SIDEBAR_OPTIONS: readonly SidebarVariant[] = ["brand", "surface"] as const;

const DENSITY_OPTIONS: readonly DensityPreset[] = [
  "comfortable",
  "compact",
] as const;

/** Modular surface and layout controls for mode, radius, sidebar chrome, and density. */
export function SurfaceStyleControls(): JSX.Element {
  const { t } = useTranslation("appearance");
  const { config, setMode, setRadius, setSidebarVariant, setDensity } =
    useTheme();

  return (
    <section className="rounded-2xl border border-border/80 bg-card p-5 text-card-foreground shadow-xs">
      <div className="mb-5 flex items-start gap-3">
        <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <SlidersHorizontal className="size-4" aria-hidden="true" />
        </span>
        <div className="min-w-0 space-y-0.5 text-start">
          <h2 className="text-base font-semibold tracking-tight text-foreground">
            {t("surface.title")}
          </h2>
          <p className="text-xs text-muted-foreground">
            {t("surface.description")}
          </p>
        </div>
      </div>

      <div className="space-y-5">
        <div className="space-y-2.5 text-start">
          <p className="text-sm font-medium text-foreground">
            {t("surface.mode.label")}
          </p>
          <div className="grid grid-cols-3 gap-2 rounded-xl border border-border/70 bg-muted/40 p-1">
            {MODE_OPTIONS.map(({ id, icon: Icon }) => {
              const isActive = config.mode === id;
              return (
                <button
                  key={id}
                  type="button"
                  data-testid={`mode-${id}`}
                  aria-pressed={isActive}
                  onClick={() => setMode(id)}
                  className={cn(
                    "inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive
                      ? "bg-card text-foreground shadow-xs ring-1 ring-border/80"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <Icon className="size-4 shrink-0" aria-hidden="true" />
                  <span>{t(`surface.mode.${id}`)}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2.5 text-start">
          <p className="text-sm font-medium text-foreground">
            {t("surface.radius.label")}
          </p>
          <div className="grid grid-cols-4 gap-2 rounded-xl border border-border/70 bg-muted/40 p-1">
            {RADIUS_OPTIONS.map((radiusKey) => {
              const isActive = config.radius === radiusKey;
              return (
                <button
                  key={radiusKey}
                  type="button"
                  data-testid={`radius-${radiusKey}`}
                  aria-pressed={isActive}
                  onClick={() => setRadius(radiusKey)}
                  className={cn(
                    "inline-flex items-center justify-center gap-2 rounded-lg px-2 py-2 text-xs font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                    isActive
                      ? "bg-card text-foreground shadow-xs ring-1 ring-border/80"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  <span
                    className="size-3.5 shrink-0 border-2 border-primary/80 bg-primary/15"
                    style={{ borderRadius: RADIUS_VALUES[radiusKey] }}
                    aria-hidden="true"
                  />
                  <span>{t(`surface.radius.${radiusKey}`)}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="space-y-2.5 text-start">
            <p className="flex items-center gap-1.5 text-sm font-medium text-foreground">
              <PanelLeft className="size-4 text-muted-foreground" aria-hidden="true" />
              <span>{t("surface.sidebar.label")}</span>
            </p>
            <div className="grid grid-cols-1 gap-2">
              {SIDEBAR_OPTIONS.map((variant) => {
                const isActive = config.sidebarVariant === variant;
                return (
                  <button
                    key={variant}
                    type="button"
                    data-testid={`sidebar-${variant}`}
                    aria-pressed={isActive}
                    onClick={() => setSidebarVariant(variant)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border p-3 text-start transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isActive
                        ? "border-primary bg-primary/5 ring-1 ring-primary/30"
                        : "border-border/80 bg-background hover:border-primary/40 hover:bg-muted/30",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-10 w-12 shrink-0 overflow-hidden rounded-lg border border-border/70 bg-background p-1",
                      )}
                      aria-hidden="true"
                    >
                      <span
                        className={cn(
                          "h-full w-3.5 rounded-sm",
                          variant === "brand"
                            ? "brand-gradient"
                            : "border border-border bg-card",
                        )}
                      />
                      <span className="ms-1 flex-1 space-y-1 pt-0.5">
                        <span className="block h-1.5 w-full rounded-xs bg-muted" />
                        <span className="block h-1.5 w-2/3 rounded-xs bg-muted/70" />
                      </span>
                    </span>
                    <span className="min-w-0 flex-1 space-y-0.5">
                      <span className="block text-sm font-medium text-foreground">
                        {t(`surface.sidebar.${variant}`)}
                      </span>
                      <span className="block text-xs text-muted-foreground">
                        {t(`surface.sidebar.${variant}Hint`)}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5 text-start">
            <p className="flex items-center gap-1.5 text-sm font-medium text-foreground">
              <LayoutGrid className="size-4 text-muted-foreground" aria-hidden="true" />
              <span>{t("surface.density.label")}</span>
            </p>
            <div className="grid grid-cols-1 gap-2">
              {DENSITY_OPTIONS.map((density) => {
                const isActive = config.density === density;
                return (
                  <button
                    key={density}
                    type="button"
                    data-testid={`density-${density}`}
                    aria-pressed={isActive}
                    onClick={() => setDensity(density)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border p-3 text-start transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      isActive
                        ? "border-primary bg-primary/5 ring-1 ring-primary/30"
                        : "border-border/80 bg-background hover:border-primary/40 hover:bg-muted/30",
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-10 w-12 shrink-0 flex-col justify-center rounded-lg border border-border/70 bg-background px-1.5",
                        density === "compact" ? "gap-1" : "gap-1.5",
                      )}
                      aria-hidden="true"
                    >
                      <span className="block h-1.5 w-full rounded-xs bg-primary/35" />
                      <span className="block h-1.5 w-4/5 rounded-xs bg-muted" />
                      {density === "compact" ? (
                        <span className="block h-1.5 w-3/5 rounded-xs bg-muted" />
                      ) : null}
                    </span>
                    <span className="min-w-0 flex-1 space-y-0.5">
                      <span className="block text-sm font-medium text-foreground">
                        {t(`surface.density.${density}`)}
                      </span>
                      <span className="block text-xs text-muted-foreground">
                        {t(`surface.density.${density}Hint`)}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
