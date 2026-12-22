import { apiClient, hasApiBaseUrl } from "@/lib/apiClient";
import {
  mockBulkDeleteOrders,
  mockBulkUpdateOrderStatus,
  mockDeleteOrder,
  mockGetOrder,
  mockGetOrders,
  mockUpdateOrderStatus,
} from "./mockData";
import type {
  Order,
  OrdersListResponse,
  OrdersQueryParams,
  OrderStatus,
} from "./types";

function toQueryString(params: OrdersQueryParams): string {
  const sp = new URLSearchParams();
  if (params.page) sp.set("page", String(params.page));
  if (params.per_page) sp.set("per_page", String(params.per_page));
  if (params.search?.trim()) sp.set("search", params.search.trim());
  if (params.status) sp.set("status", params.status);
  if (params.payment_method) sp.set("payment_method", params.payment_method);
  if (params.date_from) sp.set("date_from", params.date_from);
  if (params.date_to) sp.set("date_to", params.date_to);
  if (params.sort_by) sp.set("sort_by", params.sort_by);
  if (params.sort_dir) sp.set("sort_dir", params.sort_dir);
  const qs = sp.toString();
  return qs ? `?${qs}` : "";
}

export async function getOrders(
  params: OrdersQueryParams = {}
): Promise<OrdersListResponse> {
  if (!hasApiBaseUrl()) {
    return mockGetOrders(params);
  }
  return apiClient<OrdersListResponse>(`/orders${toQueryString(params)}`);
}

export async function getOrder(id: number | string): Promise<Order> {
  if (!hasApiBaseUrl()) {
    return mockGetOrder(id);
  }
  const response = await apiClient<{ data?: Order } | Order>(`/orders/${id}`);
  if (typeof response === "object" && response !== null && "data" in response && response.data) {
    return response.data;
  }
  return response as Order;
}

export async function updateOrderStatus(
  id: number,
  status: OrderStatus
): Promise<Order> {
  if (!hasApiBaseUrl()) {
    return mockUpdateOrderStatus(id, status);
  }
  const response = await apiClient<{ data?: Order } | Order>(`/orders/${id}`, {
    method: "POST",
    body: { _method: "put", status },
  });
  if (typeof response === "object" && response !== null && "data" in response && response.data) {
    return response.data;
  }
  return response as Order;
}

export async function deleteOrder(id: number): Promise<void> {
  if (!hasApiBaseUrl()) {
    return mockDeleteOrder(id);
  }
  await apiClient<void>(`/orders/${id}`, {
    method: "DELETE",
  });
}

export async function bulkUpdateOrderStatus(
  ids: number[],
  status: OrderStatus
): Promise<void> {
  if (!hasApiBaseUrl()) {
    return mockBulkUpdateOrderStatus(ids, status);
  }
  await apiClient<void>("/orders/bulk-status", {
    method: "POST",
    body: { ids, status },
  });
}

export async function bulkDeleteOrders(ids: number[]): Promise<void> {
  if (!hasApiBaseUrl()) {
    return mockBulkDeleteOrders(ids);
  }
  await apiClient<void>("/orders/bulk-delete", {
    method: "POST",
    body: { ids },
  });
}
