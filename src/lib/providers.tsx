import type { ReactElement, ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { PermissionsProvider } from "@/components/permissions-provider";
import { Toaster } from "@/components/ui/toaster";
import { registerQueryClientClearer } from "@/lib/apiClient";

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

export function AppProviders({ children }: AppProvidersProps): ReactElement {
  return (
    <QueryClientProvider client={queryClient}>
      <PermissionsProvider>
        {children}
        <Toaster />
      </PermissionsProvider>
    </QueryClientProvider>
  );
}
