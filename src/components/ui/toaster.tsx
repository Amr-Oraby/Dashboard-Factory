import type { JSX } from "react";
import { AlertCircle, Bell, Check, Info } from "lucide-react";
import { useToast, type ToastVariant } from "@/lib/toast";
import {
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
} from "./toast";

function getToastVisual(variant: ToastVariant = "default") {
  if (variant === "success") {
    return {
      icon: Check,
      className: "bg-primary text-primary-foreground shadow-sm",
    };
  }
  if (variant === "destructive") {
    return {
      icon: AlertCircle,
      className: "bg-destructive/10 text-destructive",
    };
  }
  if (variant === "info") {
    return {
      icon: Info,
      className: "bg-primary/10 text-primary",
    };
  }
  return {
    icon: Bell,
    className: "bg-muted text-foreground",
  };
}

export function Toaster(): JSX.Element {
  const { toasts, dismiss } = useToast();

  return (
    <ToastProvider>
      {toasts.map(({ id, title, description, variant, action }) => {
        const visual = getToastVisual(variant);
        const Icon = visual.icon;

        return (
          <Toast
            key={id}
            variant={variant}
            onOpenChange={(open) => {
              if (!open) {
                dismiss(id);
              }
            }}
          >
            <span
              className={`flex size-8 shrink-0 items-center justify-center rounded-xl ${visual.className}`}
              aria-hidden="true"
            >
              <Icon className="size-4" />
            </span>

            <div className="min-w-0 flex-1 text-start">
              {title ? <ToastTitle>{title}</ToastTitle> : null}
              {description ? (
                <ToastDescription
                  className={
                    title
                      ? "mt-0.5 text-xs leading-relaxed text-muted-foreground"
                      : "text-sm font-medium text-foreground"
                  }
                >
                  {description}
                </ToastDescription>
              ) : null}
              {action ? (
                <div className="mt-2">
                  <ToastAction
                    altText={action.label}
                    onClick={() => {
                      action.onClick();
                      dismiss(id);
                    }}
                    className="h-7 rounded-lg border-primary/25 bg-primary/10 px-2.5 text-xs font-medium text-primary hover:bg-primary/20"
                  >
                    {action.label}
                  </ToastAction>
                </div>
              ) : null}
            </div>

            <ToastClose />
          </Toast>
        );
      })}
      <ToastViewport />
    </ToastProvider>
  );
}
