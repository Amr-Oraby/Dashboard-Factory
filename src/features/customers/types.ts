export type CustomerTier = "enterprise" | "pro" | "standard";

export interface LocalizedCustomerText {
  name: string;
}

export interface Customer {
  id: string;
  ar: LocalizedCustomerText;
  en: LocalizedCustomerText;
  email: string;
  phone: string;
  tier: CustomerTier;
  is_active: boolean;
  avatar: string | null;
  orders_count: number;
  total_spent: number;
  created_at: string;
}

export interface CustomersQueryParams {
  page?: number;
  per_page?: number;
  search?: string;
  tier?: CustomerTier | "";
  is_active?: "true" | "false" | "";
}

export interface CustomersPaginationMeta {
  current_page: number;
  last_page: number;
  per_page: number;
  total: number;
}

export interface CustomersSummaryStats {
  total: number;
  active: number;
  enterprise: number;
  total_revenue: number;
}

export interface CustomersListResponse {
  data: Customer[];
  meta: CustomersPaginationMeta;
  stats: CustomersSummaryStats;
}

export interface CustomerPayload {
  ar: LocalizedCustomerText;
  en: LocalizedCustomerText;
  email: string;
  phone: string;
  tier: CustomerTier;
  is_active: boolean;
  avatar?: File | null;
}
