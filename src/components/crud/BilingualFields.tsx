import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface BilingualFieldsProps {
  title?: string;
  description?: string;
  arabicField?: ReactNode;
  englishField?: ReactNode;
  children?: ReactNode;
  className?: string;
}

export function BilingualFields({
  title,
  description,
  arabicField,
  englishField,
  children,
  className,
}: BilingualFieldsProps) {
  return (
    <div className={cn("space-y-3", className)}>
      {title || description ? (
        <div className="space-y-1 text-start">
          {title ? (
            <h3 className="text-sm font-medium text-foreground">{title}</h3>
          ) : null}
          {description ? (
            <p className="text-xs text-muted-foreground">{description}</p>
          ) : null}
        </div>
      ) : null}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {children ?? (
          <>
            {arabicField}
            {englishField}
          </>
        )}
      </div>
    </div>
  );
}
