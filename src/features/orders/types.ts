import type { PaginationMeta } from "@/components/crud/DataTable";

export type OrderStatus = "completed" | "processing" | "pending" | "cancelled";

export type PaymentMethod = "apple_pay" | "card" | "bank_transfer" | "cod";

export interface OrderItem {
  id: number;
  name_ar: string;
  name_en: string;
  sku: string;
  quantity: number;
  unit_price: number;
  total: number;
}

export interface Order {
  id: number;
  order_number: string;
  customer_name_ar: string;
  customer_name_en: string;
  customer_email: string;
  customer_phone: string;
  customer_city_ar: string;
  customer_city_en: string;
  customer_orders_count: number;
  customer_total_spent: number;
  status: OrderStatus;
  payment_method: PaymentMethod;
  currency: string;
  subtotal: number;
  tax: number;
  shipping_fee: number;
  discount: number;
  total: number;
  items_count: number;
  items: OrderItem[];
  notes_ar: string;
  notes_en: string;
  shipping_address_ar: string;
  shipping_address_en: string;
  created_at: string;
  updated_at: string;
}

export interface OrdersQueryParams {
  page?: number;
  per_page?: number;
  search?: string;
  status?: OrderStatus | "";
  payment_method?: PaymentMethod | "";
  date_from?: string;
  date_to?: string;
  sort_by?: "order_number" | "total" | "created_at" | "status";
  sort_dir?: "asc" | "desc";
}

export interface OrdersSummary {
  total_orders: number;
  total_revenue: number;
  pending_count: number;
  completed_count: number;
}

export interface OrdersListResponse {
  data: Order[];
  meta: PaginationMeta;
  summary: OrdersSummary;
}
