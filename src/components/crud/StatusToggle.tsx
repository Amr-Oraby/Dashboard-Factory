import { type JSX, useId } from "react";
import { useTranslation } from "react-i18next";
import { Switch } from "@/components/ui/switch";
import { cn } from "@/lib/utils";

export interface StatusToggleProps {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  isPending?: boolean;
  disabled?: boolean;
  label?: string;
  ariaLabel?: string;
  id?: string;
  className?: string;
}

/** Accessible status switch wrapping Shadcn Switch with pending/disabled handling. */
export function StatusToggle({
  checked,
  onCheckedChange,
  isPending = false,
  disabled = false,
  label,
  ariaLabel,
  id,
  className,
}: StatusToggleProps): JSX.Element {
  const { t } = useTranslation("common");
  const generatedId = useId();
  const switchId = id ?? generatedId;
  const isDisabled = Boolean(isPending || disabled);
  const resolvedAriaLabel =
    ariaLabel ??
    label ??
    t("status.toggle", { defaultValue: "Toggle status" });

  const switchElement = (
    <Switch
      id={switchId}
      checked={checked}
      onCheckedChange={onCheckedChange}
      disabled={isDisabled}
      aria-label={resolvedAriaLabel}
      className={label ? undefined : className}
    />
  );

  if (!label) {
    return switchElement;
  }

  return (
    <div className={cn("inline-flex items-center gap-2", className)}>
      {switchElement}
      <label
        htmlFor={switchId}
        className={cn(
          "cursor-pointer select-none text-sm font-medium text-foreground text-start",
          isDisabled && "cursor-not-allowed opacity-50"
        )}
      >
        {label}
      </label>
    </div>
  );
}
