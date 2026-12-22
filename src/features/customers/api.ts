import { apiClient, hasApiBaseUrl } from "@/lib/apiClient";
import {
  mockCreateCustomer,
  mockDeleteCustomer,
  mockGetCustomer,
  mockGetCustomers,
  mockToggleCustomerStatus,
  mockUpdateCustomer,
} from "./mockData";
import type {
  Customer,
  CustomerPayload,
  CustomersListResponse,
  CustomersQueryParams,
} from "./types";

function buildQueryString(params: CustomersQueryParams): string {
  const searchParams = new URLSearchParams();
  if (params.page) {
    searchParams.set("page", String(params.page));
  }
  if (params.per_page) {
    searchParams.set("per_page", String(params.per_page));
  }
  if (params.search?.trim()) {
    searchParams.set("search", params.search.trim());
  }
  if (params.tier) {
    searchParams.set("tier", params.tier);
  }
  if (params.is_active) {
    searchParams.set("is_active", params.is_active);
  }
  const qs = searchParams.toString();
  return qs ? `?${qs}` : "";
}

function buildCustomerFormData(
  payload: CustomerPayload,
  methodOverride?: "put",
): FormData {
  const formData = new FormData();
  if (methodOverride) {
    formData.append("_method", methodOverride);
  }
  formData.append("ar[name]", payload.ar.name.trim());
  formData.append("en[name]", payload.en.name.trim());
  formData.append("email", payload.email.trim());
  formData.append("phone", payload.phone.trim());
  formData.append("tier", payload.tier);
  formData.append("is_active", payload.is_active ? "1" : "0");
  if (payload.avatar instanceof File) {
    formData.append("avatar", payload.avatar);
  }
  return formData;
}

export async function getCustomers(
  params: CustomersQueryParams = {},
): Promise<CustomersListResponse> {
  if (!hasApiBaseUrl()) {
    return mockGetCustomers(params);
  }

  return apiClient<CustomersListResponse>(
    `/api/customers${buildQueryString(params)}`,
  );
}

export async function getCustomer(id: string): Promise<Customer> {
  if (!hasApiBaseUrl()) {
    return mockGetCustomer(id);
  }

  const response = await apiClient<{ data: Customer } | Customer>(
    `/api/customers/${id}`,
  );
  if ("data" in response && response.data) {
    return response.data;
  }
  return response as Customer;
}

export async function createCustomer(
  payload: CustomerPayload,
): Promise<Customer> {
  if (!hasApiBaseUrl()) {
    return mockCreateCustomer(payload);
  }

  const response = await apiClient<{ data: Customer } | Customer>(
    "/api/customers",
    {
      method: "POST",
      body: buildCustomerFormData(payload),
    },
  );
  if ("data" in response && response.data) {
    return response.data;
  }
  return response as Customer;
}

export async function updateCustomer(
  id: string,
  payload: CustomerPayload,
): Promise<Customer> {
  if (!hasApiBaseUrl()) {
    return mockUpdateCustomer(id, payload);
  }

  const response = await apiClient<{ data: Customer } | Customer>(
    `/api/customers/${id}`,
    {
      method: "POST",
      body: buildCustomerFormData(payload, "put"),
    },
  );
  if ("data" in response && response.data) {
    return response.data;
  }
  return response as Customer;
}

export async function deleteCustomer(id: string): Promise<void> {
  if (!hasApiBaseUrl()) {
    return mockDeleteCustomer(id);
  }

  await apiClient<void>(`/api/customers/${id}`, {
    method: "DELETE",
  });
}

export async function toggleCustomerStatus(
  id: string,
  isActive: boolean,
): Promise<Customer> {
  if (!hasApiBaseUrl()) {
    return mockToggleCustomerStatus(id, isActive);
  }

  const response = await apiClient<{ data: Customer } | Customer>(
    `/api/customers/${id}/toggle-status`,
    {
      method: "PATCH",
      body: { is_active: isActive },
    },
  );
  if ("data" in response && response.data) {
    return response.data;
  }
  return response as Customer;
}
