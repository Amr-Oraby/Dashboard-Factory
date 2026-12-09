import { type JSX, type ReactNode } from "react";
import { MoreHorizontal } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { usePermissions } from "@/components/permissions-provider";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { cn } from "@/lib/utils";

export interface ActionMenuItem {
  text: string;
  href?: string;
  onClick?: () => void;
  icon?: ReactNode;
  permission?: string;
  variant?: "default" | "destructive";
}

export interface TableActionMenuProps {
  items: ActionMenuItem[];
}

/** Permission-filtered 3-dot row action dropdown menu for CRUD tables. */
export function TableActionMenu({
  items,
}: TableActionMenuProps): JSX.Element | null {
  const { t } = useTranslation("common");
  const { hasPermission } = usePermissions();

  const permittedItems = items.filter((item) => hasPermission(item.permission));

  if (permittedItems.length === 0) {
    return null;
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label={t("table.actions", { defaultValue: "Actions" })}
          className="size-8"
        >
          <MoreHorizontal className="size-4" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent align="end" className="min-w-[160px]">
        {permittedItems.map((item, index) => {
          const isDestructive = item.variant === "destructive";
          const itemClassName = cn(
            "flex w-full cursor-pointer items-center text-start",
            isDestructive && "text-destructive focus:text-destructive"
          );

          if (item.href) {
            return (
              <DropdownMenuItem
                key={`${item.text}-${index}`}
                asChild
                className={itemClassName}
              >
                <Link to={item.href}>
                  {item.icon ? (
                    <span className="me-2 inline-flex shrink-0 items-center">
                      {item.icon}
                    </span>
                  ) : null}
                  <span>{item.text}</span>
                </Link>
              </DropdownMenuItem>
            );
          }

          return (
            <DropdownMenuItem
              key={`${item.text}-${index}`}
              onClick={item.onClick}
              className={itemClassName}
            >
              {item.icon ? (
                <span className="me-2 inline-flex shrink-0 items-center">
                  {item.icon}
                </span>
              ) : null}
              <span>{item.text}</span>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
