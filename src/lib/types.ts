export type Role = "CUSTOMER" | "ADMIN";

export interface User {
  id: number;
  full_name: string;
  email: string;
  role: Role;
  is_active: boolean;
  created_at: string;
}

export interface Brand {
  id: number;
  name: string;
  description: string;
  created_at: string;
}

export interface Product {
  id: number;
  brand_id: number;
  name: string;
  description: string;
  price: number;
  stock_quantity: number;
  preorder_available: boolean;
  preorder_release_date: string | null;
  image_url: string;
  is_active: boolean;
  created_at: string;
  rating?: number;
  review_count?: number;
}

export type OrderStatus = "PENDING" | "PAID" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED";
export type OrderType = "ORDER" | "PREORDER";

export interface OrderItem {
  id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  unit_price: number;
  subtotal: number;
}

export interface Order {
  id: number;
  user_id: number;
  order_type: OrderType;
  status: OrderStatus;
  total_amount: number;
  ordered_at: string;
  items: OrderItem[];
}

export type PaymentStatus = "PENDING" | "PAID" | "FAILED";
export interface Payment {
  id: number;
  order_id: number;
  payment_method: string;
  amount: number;
  payment_status: PaymentStatus;
  paid_at: string | null;
}

export interface Review {
  id: number;
  product_id: number;
  user_id: number;
  rating: number;
  review_text: string;
  created_at: string;
}

export interface InventoryLog {
  id: number;
  product_id: number;
  action_type: "RESTOCK" | "SALE" | "ADJUSTMENT";
  quantity_changed: number;
  previous_stock: number;
  new_stock: number;
  performed_by: number;
  created_at: string;
}

export interface CartItem {
  product_id: number;
  quantity: number;
}
