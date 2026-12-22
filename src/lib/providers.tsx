import type { ReactElement, ReactNode } from "react";
import { DirectionProvider } from "@radix-ui/react-direction";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { MotionConfig } from "motion/react";
import { useTranslation } from "react-i18next";
import { PermissionsProvider } from "@/components/permissions-provider";
import { Toaster } from "@/components/ui/toaster";
import { registerQueryClientClearer } from "@/lib/apiClient";
import { ThemeProvider } from "@/lib/theme";

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 30_000,
    },
  },
});

registerQueryClientClearer(() => {
  queryClient.clear();
});

export interface AppProvidersProps {
  children: ReactNode;
}

function DirectionSync({ children }: { children: ReactNode }): ReactElement {
  const { i18n } = useTranslation();
  const lang = i18n.resolvedLanguage ?? i18n.language ?? "ar";
  const dir = lang.startsWith("en") ? "ltr" : "rtl";

  return <DirectionProvider dir={dir}>{children}</DirectionProvider>;
}

export function AppProviders({ children }: AppProvidersProps): ReactElement {
  return (
    <QueryClientProvider client={queryClient}>
      <MotionConfig reducedMotion="user">
        <ThemeProvider>
          <DirectionSync>
            <PermissionsProvider>
              {children}
              <Toaster />
            </PermissionsProvider>
          </DirectionSync>
        </ThemeProvider>
      </MotionConfig>
    </QueryClientProvider>
  );
}
