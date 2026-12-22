import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { toast } from "@/lib/toast";
import {
  createCustomer,
  deleteCustomer,
  getCustomer,
  getCustomers,
  toggleCustomerStatus,
  updateCustomer,
} from "./api";
import type { CustomerPayload, CustomersQueryParams } from "./types";

export const customersQueryKeys = {
  all: ["customers"] as const,
  list: (params: CustomersQueryParams) =>
    ["customers", "list", params] as const,
  detail: (id: string) => ["customers", "detail", id] as const,
};

export function useCustomers(params: CustomersQueryParams) {
  return useQuery({
    queryKey: customersQueryKeys.list(params),
    queryFn: () => getCustomers(params),
  });
}

export function useCustomer(id?: string) {
  return useQuery({
    queryKey: customersQueryKeys.detail(id ?? ""),
    queryFn: () => getCustomer(id ?? ""),
    enabled: Boolean(id),
  });
}

export function useCreateCustomer() {
  const queryClient = useQueryClient();
  const { t } = useTranslation("customers");

  return useMutation({
    mutationFn: (payload: CustomerPayload) => createCustomer(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: customersQueryKeys.all });
      toast.success(t("toasts.created"));
    },
    onError: (error: Error) => {
      toast.error(error.message || t("toasts.createError"));
    },
  });
}

export function useUpdateCustomer() {
  const queryClient = useQueryClient();
  const { t } = useTranslation("customers");

  return useMutation({
    mutationFn: ({ id, payload }: { id: string; payload: CustomerPayload }) =>
      updateCustomer(id, payload),
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({
        queryKey: ["customers", "list"],
      });
      void queryClient.invalidateQueries({
        queryKey: customersQueryKeys.detail(variables.id),
      });
      toast.success(t("toasts.updated"));
    },
    onError: (error: Error) => {
      toast.error(error.message || t("toasts.updateError"));
    },
  });
}

export function useDeleteCustomer() {
  const queryClient = useQueryClient();
  const { t } = useTranslation("customers");

  return useMutation({
    mutationFn: (id: string) => deleteCustomer(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: customersQueryKeys.all });
      toast.success(t("toasts.deleted"));
    },
    onError: (error: Error) => {
      toast.error(error.message || t("toasts.deleteError"));
    },
  });
}

export function useToggleCustomerStatus() {
  const queryClient = useQueryClient();
  const { t } = useTranslation("customers");

  return useMutation({
    mutationFn: ({ id, isActive }: { id: string; isActive: boolean }) =>
      toggleCustomerStatus(id, isActive),
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({
        queryKey: ["customers", "list"],
      });
      void queryClient.invalidateQueries({
        queryKey: customersQueryKeys.detail(variables.id),
      });
      toast.success(
        variables.isActive
          ? t("toasts.activated")
          : t("toasts.deactivated"),
      );
    },
    onError: (error: Error) => {
      toast.error(error.message || t("toasts.toggleError"));
    },
  });
}
