import { useState, type JSX } from "react";
import { Check, Copy } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { generateThemeCssSnippet } from "@/lib/color-utils";
import { useTheme } from "@/lib/theme";
import { toast } from "@/lib/toast";

export interface ExportTokensDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/** Modal displaying generated light and dark CSS custom properties with copy action. */
export function ExportTokensDialog({
  open,
  onOpenChange,
}: ExportTokensDialogProps): JSX.Element {
  const { t } = useTranslation("appearance");
  const { config } = useTheme();
  const [copied, setCopied] = useState(false);

  const cssSnippet = generateThemeCssSnippet(config);

  const handleCopy = async (): Promise<void> => {
    try {
      await navigator.clipboard.writeText(cssSnippet);
      setCopied(true);
      toast.success(t("exportDialog.copiedToast"));
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error(t("exportDialog.copyErrorToast"));
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>{t("exportDialog.title")}</DialogTitle>
          <DialogDescription>
            {t("exportDialog.description")}
          </DialogDescription>
        </DialogHeader>

        <pre
          dir="ltr"
          className="max-h-80 overflow-auto rounded-xl border border-border bg-muted/40 p-4 text-start font-mono text-xs leading-relaxed text-foreground"
        >
          <code>{cssSnippet}</code>
        </pre>

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            {t("exportDialog.close")}
          </Button>
          <Button type="button" onClick={() => void handleCopy()}>
            {copied ? (
              <Check className="size-4" aria-hidden="true" />
            ) : (
              <Copy className="size-4" aria-hidden="true" />
            )}
            <span>
              {copied ? t("exportDialog.copied") : t("exportDialog.copy")}
            </span>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
