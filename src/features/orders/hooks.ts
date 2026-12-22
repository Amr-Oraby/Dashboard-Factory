import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { toast } from "@/lib/toast";
import {
  bulkDeleteOrders,
  bulkUpdateOrderStatus,
  deleteOrder,
  getOrder,
  getOrders,
  updateOrderStatus,
} from "./api";
import type { OrdersQueryParams, OrderStatus } from "./types";

export const orderKeys = {
  all: ["orders"] as const,
  lists: () => [...orderKeys.all, "list"] as const,
  list: (params: OrdersQueryParams) => [...orderKeys.lists(), params] as const,
  details: () => [...orderKeys.all, "detail"] as const,
  detail: (id: number | string) => [...orderKeys.details(), String(id)] as const,
};

export function useOrders(params: OrdersQueryParams = {}) {
  return useQuery({
    queryKey: orderKeys.list(params),
    queryFn: () => getOrders(params),
  });
}

export function useOrder(id: number | string | undefined) {
  return useQuery({
    queryKey: orderKeys.detail(id ?? ""),
    queryFn: () => getOrder(id ?? ""),
    enabled: Boolean(id),
  });
}

export function useUpdateOrderStatus() {
  const queryClient = useQueryClient();
  const { t } = useTranslation("orders");

  return useMutation({
    mutationFn: ({ id, status }: { id: number; status: OrderStatus }) =>
      updateOrderStatus(id, status),
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({ queryKey: orderKeys.all });
      void queryClient.invalidateQueries({
        queryKey: orderKeys.detail(variables.id),
      });
      toast.success(t("messages.statusUpdated"));
    },
    onError: (err: Error) => {
      toast.error(err.message || t("messages.actionError"));
    },
  });
}

export function useDeleteOrder() {
  const queryClient = useQueryClient();
  const { t } = useTranslation("orders");

  return useMutation({
    mutationFn: (id: number) => deleteOrder(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: orderKeys.all });
      toast.delete(t("messages.deleted"));
    },
    onError: (err: Error) => {
      toast.error(err.message || t("messages.actionError"));
    },
  });
}

export function useBulkUpdateOrderStatus() {
  const queryClient = useQueryClient();
  const { t } = useTranslation("orders");

  return useMutation({
    mutationFn: ({ ids, status }: { ids: number[]; status: OrderStatus }) =>
      bulkUpdateOrderStatus(ids, status),
    onSuccess: (_data, variables) => {
      void queryClient.invalidateQueries({ queryKey: orderKeys.all });
      toast.success(t("messages.bulkStatusUpdated", { count: variables.ids.length }));
    },
    onError: (err: Error) => {
      toast.error(err.message || t("messages.actionError"));
    },
  });
}

export function useBulkDeleteOrders() {
  const queryClient = useQueryClient();
  const { t } = useTranslation("orders");

  return useMutation({
    mutationFn: (ids: number[]) => bulkDeleteOrders(ids),
    onSuccess: (_data, ids) => {
      void queryClient.invalidateQueries({ queryKey: orderKeys.all });
      toast.delete(t("messages.bulkDeleted", { count: ids.length }));
    },
    onError: (err: Error) => {
      toast.error(err.message || t("messages.actionError"));
    },
  });
}
