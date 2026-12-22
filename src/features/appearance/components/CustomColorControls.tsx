import { useEffect, useState, type ChangeEvent, type JSX } from "react";
import { Pipette } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  getContrastForeground,
  isValidHexColor,
  normalizeHex,
} from "@/lib/color-utils";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

/** Custom hex color controls for primary and brand accent tokens with live contrast feedback. */
export function CustomColorControls(): JSX.Element {
  const { t } = useTranslation("appearance");
  const { config, setCustomColors } = useTheme();

  const [primaryDraft, setPrimaryDraft] = useState(config.colors.primary);
  const [accentDraft, setAccentDraft] = useState(config.colors.brandAccent);

  useEffect(() => {
    setPrimaryDraft(config.colors.primary);
  }, [config.colors.primary]);

  useEffect(() => {
    setAccentDraft(config.colors.brandAccent);
  }, [config.colors.brandAccent]);

  const isPrimaryValid = isValidHexColor(primaryDraft);
  const isAccentValid = isValidHexColor(accentDraft);
  const contrastForeground = getContrastForeground(config.colors.primary);
  const isWhiteForeground = contrastForeground === "#ffffff";

  const handlePrimaryTextChange = (
    event: ChangeEvent<HTMLInputElement>,
  ): void => {
    const nextValue = event.target.value;
    setPrimaryDraft(nextValue);
    if (isValidHexColor(nextValue)) {
      setCustomColors({ primary: normalizeHex(nextValue) });
    }
  };

  const handlePrimaryPickerChange = (
    event: ChangeEvent<HTMLInputElement>,
  ): void => {
    const normalized = normalizeHex(event.target.value);
    setPrimaryDraft(normalized);
    setCustomColors({ primary: normalized });
  };

  const handleAccentTextChange = (
    event: ChangeEvent<HTMLInputElement>,
  ): void => {
    const nextValue = event.target.value;
    setAccentDraft(nextValue);
    if (isValidHexColor(nextValue)) {
      setCustomColors({ brandAccent: normalizeHex(nextValue) });
    }
  };

  const handleAccentPickerChange = (
    event: ChangeEvent<HTMLInputElement>,
  ): void => {
    const normalized = normalizeHex(event.target.value);
    setAccentDraft(normalized);
    setCustomColors({ brandAccent: normalized });
  };

  return (
    <section className="rounded-2xl border border-border/80 bg-card p-5 text-card-foreground shadow-xs">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Pipette className="size-4" aria-hidden="true" />
          </span>
          <div className="min-w-0 space-y-0.5 text-start">
            <h2 className="text-base font-semibold tracking-tight text-foreground">
              {t("customColors.title")}
            </h2>
            <p className="text-xs text-muted-foreground">
              {t("customColors.description")}
            </p>
          </div>
        </div>

        <Badge
          variant="outline"
          className="shrink-0 gap-1.5 border-border/80 bg-muted/40 font-medium"
        >
          <span
            className="size-2.5 rounded-full border border-border/60"
            style={{ backgroundColor: contrastForeground }}
            aria-hidden="true"
          />
          <span>
            {t("customColors.contrastLabel")}:{" "}
            {isWhiteForeground
              ? t("customColors.contrastWhite")
              : t("customColors.contrastDark")}
          </span>
          <span dir="ltr" className="font-mono text-[11px] text-muted-foreground">
            ({contrastForeground})
          </span>
        </Badge>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2 rounded-xl border border-border/70 bg-background/60 p-3.5 text-start">
          <Label htmlFor="custom-primary-hex" className="text-sm font-medium">
            {t("customColors.primaryLabel")}
          </Label>
          <div className="flex items-center gap-2.5">
            <input
              type="color"
              aria-label={t("customColors.primaryLabel")}
              value={normalizeHex(config.colors.primary)}
              onChange={handlePrimaryPickerChange}
              className="h-9 w-11 shrink-0 cursor-pointer rounded-md border border-input bg-card p-1"
            />
            <Input
              id="custom-primary-hex"
              data-testid="custom-primary-hex"
              dir="ltr"
              value={primaryDraft}
              onChange={handlePrimaryTextChange}
              placeholder="#4338ca"
              spellCheck={false}
              className={cn(
                "font-mono text-sm uppercase",
                !isPrimaryValid && "border-destructive focus-visible:ring-destructive",
              )}
            />
          </div>
          <p
            className={cn(
              "text-xs",
              isPrimaryValid ? "text-muted-foreground" : "text-destructive",
            )}
          >
            {isPrimaryValid
              ? t("customColors.primaryHint")
              : t("customColors.invalidHex")}
          </p>
        </div>

        <div className="space-y-2 rounded-xl border border-border/70 bg-background/60 p-3.5 text-start">
          <Label htmlFor="custom-accent-hex" className="text-sm font-medium">
            {t("customColors.accentLabel")}
          </Label>
          <div className="flex items-center gap-2.5">
            <input
              type="color"
              aria-label={t("customColors.accentLabel")}
              value={normalizeHex(config.colors.brandAccent)}
              onChange={handleAccentPickerChange}
              className="h-9 w-11 shrink-0 cursor-pointer rounded-md border border-input bg-card p-1"
            />
            <Input
              id="custom-accent-hex"
              data-testid="custom-accent-hex"
              dir="ltr"
              value={accentDraft}
              onChange={handleAccentTextChange}
              placeholder="#818cf8"
              spellCheck={false}
              className={cn(
                "font-mono text-sm uppercase",
                !isAccentValid && "border-destructive focus-visible:ring-destructive",
              )}
            />
          </div>
          <p
            className={cn(
              "text-xs",
              isAccentValid ? "text-muted-foreground" : "text-destructive",
            )}
          >
            {isAccentValid
              ? t("customColors.accentHint")
              : t("customColors.invalidHex")}
          </p>
        </div>
      </div>
    </section>
  );
}
