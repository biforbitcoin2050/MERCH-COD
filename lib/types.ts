export const ORDER_STATUSES = [
  "cancelled",
  "expired",
  "completed",
  "failed",
  "pending",
  "processing"
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export type Product = {
  id: number;
  name: string;
  production_cost: number;
};

export type Order = {
  id: number;
  order_ref: string;
  date: string;
  client_name: string;
  wilaya: string;
  product_id: number;
  quantity: number;
  selling_price: number;
  status: OrderStatus;
  supplier_paid: boolean;
  created_at: string;
  products?: Product;
};

export type AdSpend = {
  id: number;
  product_id: number;
  amount: number;
  period_start: string;
  period_end: string;
  products?: Product;
};
