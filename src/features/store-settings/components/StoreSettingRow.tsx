import type { JSX, ReactNode } from "react";
import { Label } from "@/components/ui/label";

export interface StoreSettingRowProps {
  title: string;
  description?: string;
  htmlFor?: string;
  error?: string;
  control: ReactNode;
}

/** Clean horizontal setting row used across all Store Settings sections. */
export function StoreSettingRow({
  title,
  description,
  htmlFor,
  error,
  control,
}: StoreSettingRowProps): JSX.Element {
  return (
    <div className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
      <div className="min-w-0 flex-1 space-y-0.5 text-start">
        {htmlFor ? (
          <Label
            htmlFor={htmlFor}
            className="text-sm font-medium text-foreground"
          >
            {title}
          </Label>
        ) : (
          <p className="text-sm font-medium text-foreground">{title}</p>
        )}
        {description ? (
          <p className="text-xs leading-relaxed text-muted-foreground">
            {description}
          </p>
        ) : null}
        {error ? (
          <p role="alert" className="text-xs font-medium text-destructive">
            {error}
          </p>
        ) : null}
      </div>
      <div className="shrink-0 sm:flex sm:justify-end">{control}</div>
    </div>
  );
}

export function SectionIntro({
  title,
  description,
}: {
  title: string;
  description: string;
}): JSX.Element {
  return (
    <div className="py-5 text-start">
      <h2 className="text-base font-semibold text-foreground">{title}</h2>
      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
        {description}
      </p>
    </div>
  );
}
