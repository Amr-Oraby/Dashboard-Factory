import { type JSX, type MouseEvent } from "react";
import { Loader2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export interface DeleteConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onConfirm: () => void;
  isPending?: boolean;
  title?: string;
  description?: string;
}

/** Confirmation AlertDialog for destructive delete operations with pending spinner state. */
export function DeleteConfirmDialog({
  open,
  onOpenChange,
  onConfirm,
  isPending = false,
  title,
  description,
}: DeleteConfirmDialogProps): JSX.Element {
  const { t } = useTranslation("common");

  const handleConfirmClick = (event: MouseEvent<HTMLButtonElement>): void => {
    event.preventDefault();
    if (!isPending) {
      onConfirm();
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader className="text-start">
          <AlertDialogTitle>
            {title ??
              t("deleteDialog.title", {
                defaultValue: "Are you sure you want to delete this item?",
              })}
          </AlertDialogTitle>
          <AlertDialogDescription>
            {description ??
              t("deleteDialog.description", {
                defaultValue:
                  "This action cannot be undone. This will permanently delete the selected record.",
              })}
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isPending}>
            {t("actions.cancel", { defaultValue: "Cancel" })}
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleConfirmClick}
            disabled={isPending}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            {isPending ? (
              <>
                <Loader2
                  className="me-2 size-4 animate-spin"
                  aria-hidden="true"
                />
                {t("deleteDialog.deleting", { defaultValue: "Deleting..." })}
              </>
            ) : (
              t("actions.delete", { defaultValue: "Delete" })
            )}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
