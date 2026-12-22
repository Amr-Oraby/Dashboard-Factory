import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type JSX,
  type ReactNode,
} from "react";
import { useQuery } from "@tanstack/react-query";
import { Loader2, ShieldAlert } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import { apiClient, hasApiBaseUrl } from "@/lib/apiClient";
import { getToken } from "@/lib/auth";
import { cn } from "@/lib/utils";

export interface PermissionsContextValue {
  permissions: string[];
  isLoading: boolean;
  hasPermission: (permission?: string) => boolean;
}

const PermissionsContext = createContext<PermissionsContextValue | undefined>(
  undefined
);

function filterStringItems(value: unknown): string[] {
  if (!Array.isArray(value)) {
    return [];
  }
  return value.filter((item): item is string => typeof item === "string");
}

function extractPermissions(payload: unknown): string[] {
  if (Array.isArray(payload)) {
    return filterStringItems(payload);
  }
  if (payload && typeof payload === "object") {
    const record = payload as Record<string, unknown>;
    if (Array.isArray(record.permissions)) {
      return filterStringItems(record.permissions);
    }
    if (Array.isArray(record.data)) {
      return filterStringItems(record.data);
    }
    if (record.data && typeof record.data === "object") {
      const nested = record.data as Record<string, unknown>;
      if (Array.isArray(nested.permissions)) {
        return filterStringItems(nested.permissions);
      }
    }
  }
  return [];
}

export interface PermissionsProviderProps {
  children: ReactNode;
  endpoint?: string;
}

/** Provides RBAC permissions fetched from the API for the authenticated user. */
export function PermissionsProvider({
  children,
  endpoint = "/api/permissions",
}: PermissionsProviderProps): JSX.Element {
  const hasToken = Boolean(getToken());
  const apiConfigured = hasApiBaseUrl();

  const { data, isLoading } = useQuery({
    queryKey: ["permissions", endpoint, hasToken],
    queryFn: () => apiClient<unknown>(endpoint),
    enabled: hasToken && apiConfigured,
    staleTime: 5 * 60 * 1000,
    retry: false,
  });

  const permissions = useMemo(() => extractPermissions(data), [data]);

  const hasPermission = useCallback(
    (permission?: string): boolean => {
      if (!permission || !apiConfigured) {
        return true;
      }
      return permissions.includes(permission) || permissions.includes("*");
    },
    [permissions, apiConfigured]
  );

  const value = useMemo<PermissionsContextValue>(
    () => ({
      permissions,
      isLoading: hasToken && apiConfigured ? isLoading : false,
      hasPermission,
    }),
    [permissions, hasToken, apiConfigured, isLoading, hasPermission]
  );

  return (
    <PermissionsContext.Provider value={value}>
      {children}
    </PermissionsContext.Provider>
  );
}

/** Returns the current permissions context; must be called inside PermissionsProvider. */
export function usePermissions(): PermissionsContextValue {
  const context = useContext(PermissionsContext);
  if (!context) {
    throw new Error("usePermissions must be used within a PermissionsProvider");
  }
  return context;
}

export interface PermissionGuardProps {
  permission?: string;
  type?: "page" | "element";
  children: ReactNode;
}

/** Conditionally renders children based on the user's granted permissions. */
export function PermissionGuard({
  permission,
  type = "page",
  children,
}: PermissionGuardProps): JSX.Element | null {
  const { hasPermission, isLoading } = usePermissions();
  const { t } = useTranslation("common");

  if (!permission) {
    return <>{children}</>;
  }

  if (isLoading) {
    if (type === "element") {
      return null;
    }
    return (
      <div className="flex min-h-[50vh] items-center justify-center p-6">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="size-4 animate-spin" aria-hidden="true" />
          <span>
            {t("permissions.loading", {
              defaultValue: "Checking permissions...",
            })}
          </span>
        </div>
      </div>
    );
  }

  if (hasPermission(permission)) {
    return <>{children}</>;
  }

  if (type === "element") {
    return null;
  }

  return (
    <div className="flex min-h-[50vh] items-center justify-center p-6">
      <div
        role="alert"
        className={cn(
          "w-full max-w-md rounded-lg border border-border bg-card p-6 text-center text-card-foreground shadow-xs"
        )}
      >
        <div className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <ShieldAlert className="size-6" aria-hidden="true" />
        </div>
        <h2 className="text-lg font-semibold text-foreground">
          {t("unauthorized.title", { defaultValue: "Unauthorized" })}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">
          {t("unauthorized.description", {
            defaultValue: "You do not have permission to access this page.",
          })}
        </p>
        <Link
          to="/"
          className="mt-5 inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          {t("unauthorized.backHome", { defaultValue: "Back to Dashboard" })}
        </Link>
      </div>
    </div>
  );
}
