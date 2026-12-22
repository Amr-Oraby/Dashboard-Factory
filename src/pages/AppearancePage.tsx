import { useState, type JSX } from "react";
import { Code2, Palette, RotateCcw } from "lucide-react";
import { useTranslation } from "react-i18next";
import { PageHeader } from "@/components/layout/PageHeader";
import { StaggerGroup, StaggerItem } from "@/components/motion/MotionPrimitives";
import { Button } from "@/components/ui/button";
import { CustomColorControls } from "@/features/appearance/components/CustomColorControls";
import { ExportTokensDialog } from "@/features/appearance/components/ExportTokensDialog";
import { LiveThemePreview } from "@/features/appearance/components/LiveThemePreview";
import { PalettePresetsGrid } from "@/features/appearance/components/PalettePresetsGrid";
import { SurfaceStyleControls } from "@/features/appearance/components/SurfaceStyleControls";
import { useTheme } from "@/lib/theme";
import { toast } from "@/lib/toast";

/** Appearance Studio page for configuring brand palettes, surface styles, and live previews. */
export function AppearancePage(): JSX.Element {
  const { t } = useTranslation("appearance");
  const { resetTheme } = useTheme();
  const [exportOpen, setExportOpen] = useState(false);

  const handleReset = (): void => {
    resetTheme();
    toast.info(t("toast.reset"));
  };

  return (
    <StaggerGroup className="min-w-0 space-y-6">
      <StaggerItem>
        <PageHeader
          icon={Palette}
          title={t("page.title")}
          description={t("page.description")}
          actions={
            <>
              <Button
                type="button"
                variant="outline"
                data-testid="reset-theme"
                onClick={handleReset}
              >
                <RotateCcw className="size-4" aria-hidden="true" />
                <span>{t("actions.reset")}</span>
              </Button>
              <Button type="button" onClick={() => setExportOpen(true)}>
                <Code2 className="size-4" aria-hidden="true" />
                <span>{t("actions.export")}</span>
              </Button>
            </>
          }
        />
      </StaggerItem>

      <div className="grid grid-cols-1 items-start gap-6 xl:grid-cols-12">
        <StaggerItem className="space-y-6 xl:col-span-7">
          <PalettePresetsGrid />
          <CustomColorControls />
          <SurfaceStyleControls />
        </StaggerItem>

        <StaggerItem className="xl:sticky xl:top-20 xl:col-span-5">
          <LiveThemePreview />
        </StaggerItem>
      </div>

      <ExportTokensDialog open={exportOpen} onOpenChange={setExportOpen} />
    </StaggerGroup>
  );
}
