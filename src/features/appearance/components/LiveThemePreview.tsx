import type { JSX } from "react";
import { BellRing, Eye, Globe, TrendingUp, Wallet } from "lucide-react";
import { useTranslation } from "react-i18next";
import { DetailInfoTile } from "@/components/dashboard/DetailInfoTile";
import { KpiStatCard } from "@/components/dashboard/KpiStatCard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/lib/theme";
import { toast } from "@/lib/toast";

/** Sticky live preview panel rendering real dashboard primitives under the active theme. */
export function LiveThemePreview(): JSX.Element {
  const { t } = useTranslation("appearance");
  const { resolvedMode } = useTheme();

  const handleTestToast = (): void => {
    toast.success(
      t("preview.testToastMessage"),
      t("preview.testToastTitle"),
    );
  };

  return (
    <section className="rounded-2xl border border-border/80 bg-card p-5 text-card-foreground shadow-xs">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Eye className="size-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 space-y-0.5 text-start">
            <h2 className="text-base font-semibold tracking-tight text-foreground">
              {t("preview.title")}
            </h2>
            <p className="text-xs text-muted-foreground">
              {t("preview.description")}
            </p>
          </div>
        </div>

        <Badge variant="secondary" className="shrink-0 capitalize">
          {t("preview.modeBadge", { mode: t(`surface.mode.${resolvedMode}`) })}
        </Badge>
      </div>

      <div className="space-y-4">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <KpiStatCard
            variant="featured"
            icon={Wallet}
            label={t("preview.kpiFeaturedLabel")}
            value={<span dir="ltr">{t("preview.kpiFeaturedValue")}</span>}
            hint={t("preview.kpiFeaturedHint")}
          />
          <KpiStatCard
            variant="default"
            tone="success"
            icon={TrendingUp}
            label={t("preview.kpiSuccessLabel")}
            value={<span dir="ltr">{t("preview.kpiSuccessValue")}</span>}
            hint={t("preview.kpiSuccessHint")}
          />
        </div>

        <div className="space-y-2 rounded-xl border border-border/60 bg-background/60 p-3.5 text-start">
          <p className="text-xs font-medium text-muted-foreground">
            {t("preview.buttonsLabel")}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Button type="button" size="sm">
              {t("preview.btnPrimary")}
            </Button>
            <Button type="button" size="sm" variant="secondary">
              {t("preview.btnSecondary")}
            </Button>
            <Button type="button" size="sm" variant="outline">
              {t("preview.btnOutline")}
            </Button>
            <Button type="button" size="sm" variant="destructive">
              {t("preview.btnDestructive")}
            </Button>
          </div>
        </div>

        <div className="space-y-2 rounded-xl border border-border/60 bg-background/60 p-3.5 text-start">
          <p className="text-xs font-medium text-muted-foreground">
            {t("preview.badgesLabel")}
          </p>
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{t("preview.badgeDefault")}</Badge>
            <Badge variant="secondary">{t("preview.badgeSecondary")}</Badge>
            <Badge variant="outline">{t("preview.badgeOutline")}</Badge>
          </div>
        </div>

        <DetailInfoTile
          icon={Globe}
          label={t("preview.tileLabel")}
          value={t("preview.tileValue")}
          ltr
          tone="primary"
        />

        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={handleTestToast}
        >
          <BellRing className="size-4" aria-hidden="true" />
          <span>{t("preview.testToastButton")}</span>
        </Button>
      </div>
    </section>
  );
}
