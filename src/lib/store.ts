import { create } from "zustand";
import { persist } from "zustand/middleware";
import * as mock from "./mock-data";
import type { Brand, CartItem, InventoryLog, Order, OrderStatus, Payment, Product, Review, User } from "./types";

interface AppState {
  // auth
  currentUser: User | null;
  login: (email: string, password: string) => { ok: boolean; error?: string };
  register: (full_name: string, email: string, password: string) => { ok: boolean; error?: string };
  logout: () => void;
  updateProfile: (patch: Partial<Pick<User, "full_name" | "email">>) => void;

  // data
  brands: Brand[];
  products: Product[];
  users: User[];
  orders: Order[];
  payments: Payment[];
  reviews: Review[];
  inventoryLogs: InventoryLog[];

  // cart
  cart: CartItem[];
  addToCart: (product_id: number, quantity?: number) => void;
  updateCartQty: (product_id: number, quantity: number) => void;
  removeFromCart: (product_id: number) => void;
  clearCart: () => void;

  // orders
  placeOrder: () => Order | null;
  markOrderPaid: (order_id: number) => void;
  updateOrderStatus: (order_id: number, status: OrderStatus) => void;

  // reviews
  addReview: (product_id: number, rating: number, review_text: string) => void;

  // admin CRUD
  upsertBrand: (b: Omit<Brand, "id" | "created_at"> & { id?: number }) => void;
  deleteBrand: (id: number) => void;
  upsertProduct: (p: Omit<Product, "id" | "created_at"> & { id?: number }) => void;
  deleteProduct: (id: number) => void;
  adjustStock: (product_id: number, delta: number, action: "RESTOCK" | "ADJUSTMENT") => void;
  setUserActive: (user_id: number, active: boolean) => void;
}

export const useApp = create<AppState>()(
  persist(
    (set, get) => ({
      currentUser: null,
      brands: mock.brands,
      products: mock.products,
      users: mock.users,
      orders: mock.orders,
      payments: mock.payments,
      reviews: mock.reviews,
      inventoryLogs: mock.inventoryLogs,
      cart: [],

      login: (email, password) => {
        const u = get().users.find((x) => x.email.toLowerCase() === email.toLowerCase());
        if (!u) return { ok: false, error: "No account with that email." };
        if (!u.is_active) return { ok: false, error: "Account is disabled." };
        if (password.length < 4) return { ok: false, error: "Password too short." };
        set({ currentUser: u });
        return { ok: true };
      },
      register: (full_name, email, password) => {
        if (get().users.some((x) => x.email.toLowerCase() === email.toLowerCase()))
          return { ok: false, error: "Email already registered." };
        if (password.length < 6) return { ok: false, error: "Password must be at least 6 characters." };
        const u: User = {
          id: Math.max(0, ...get().users.map((x) => x.id)) + 1,
          full_name, email, role: "CUSTOMER", is_active: true,
          created_at: new Date().toISOString(),
        };
        set({ users: [...get().users, u], currentUser: u });
        return { ok: true };
      },
      logout: () => set({ currentUser: null }),
      updateProfile: (patch) => {
        const u = get().currentUser; if (!u) return;
        const updated = { ...u, ...patch };
        set({ currentUser: updated, users: get().users.map((x) => x.id === u.id ? updated : x) });
      },

      addToCart: (product_id, quantity = 1) => {
        const existing = get().cart.find((c) => c.product_id === product_id);
        if (existing) {
          set({ cart: get().cart.map((c) => c.product_id === product_id ? { ...c, quantity: c.quantity + quantity } : c) });
        } else {
          set({ cart: [...get().cart, { product_id, quantity }] });
        }
      },
      updateCartQty: (product_id, quantity) => {
        if (quantity <= 0) { get().removeFromCart(product_id); return; }
        set({ cart: get().cart.map((c) => c.product_id === product_id ? { ...c, quantity } : c) });
      },
      removeFromCart: (product_id) => set({ cart: get().cart.filter((c) => c.product_id !== product_id) }),
      clearCart: () => set({ cart: [] }),

      placeOrder: () => {
        const { currentUser, cart, products } = get();
        if (!currentUser || cart.length === 0) return null;
        const items = cart.map((c, i) => {
          const p = products.find((x) => x.id === c.product_id)!;
          return { id: Date.now() + i, order_id: 0, product_id: p.id, quantity: c.quantity, unit_price: p.price, subtotal: p.price * c.quantity };
        });
        const total = items.reduce((s, i) => s + i.subtotal, 0);
        const hasPreorder = cart.some((c) => products.find((p) => p.id === c.product_id)?.preorder_available);
        const order: Order = {
          id: Math.max(1000, ...get().orders.map((o) => o.id)) + 1,
          user_id: currentUser.id,
          order_type: hasPreorder ? "PREORDER" : "ORDER",
          status: "PENDING",
          total_amount: total,
          ordered_at: new Date().toISOString(),
          items: items.map((i) => ({ ...i, order_id: 0 })),
        };
        order.items = order.items.map((it) => ({ ...it, order_id: order.id }));
        const payment: Payment = {
          id: Math.max(5000, ...get().payments.map((p) => p.id)) + 1,
          order_id: order.id, payment_method: "Bank QR", amount: total, payment_status: "PENDING", paid_at: null,
        };
        set({ orders: [order, ...get().orders], payments: [payment, ...get().payments], cart: [] });
        return order;
      },
      markOrderPaid: (order_id) => {
        set({
          orders: get().orders.map((o) => o.id === order_id ? { ...o, status: o.order_type === "PREORDER" ? "PROCESSING" : "PAID" } : o),
          payments: get().payments.map((p) => p.order_id === order_id ? { ...p, payment_status: "PAID", paid_at: new Date().toISOString() } : p),
        });
      },
      updateOrderStatus: (order_id, status) => {
        set({ orders: get().orders.map((o) => o.id === order_id ? { ...o, status } : o) });
      },

      addReview: (product_id, rating, review_text) => {
        const u = get().currentUser; if (!u) return;
        const r: Review = {
          id: Math.max(0, ...get().reviews.map((x) => x.id)) + 1,
          product_id, user_id: u.id, rating, review_text, created_at: new Date().toISOString(),
        };
        const prodReviews = [...get().reviews.filter((x) => x.product_id === product_id), r];
        const avg = prodReviews.reduce((s, x) => s + x.rating, 0) / prodReviews.length;
        set({
          reviews: [r, ...get().reviews],
          products: get().products.map((p) => p.id === product_id ? { ...p, rating: Number(avg.toFixed(1)), review_count: prodReviews.length } : p),
        });
      },

      upsertBrand: (b) => {
        if (b.id) {
          set({ brands: get().brands.map((x) => x.id === b.id ? { ...x, ...b } as Brand : x) });
        } else {
          const nb: Brand = { id: Math.max(0, ...get().brands.map((x) => x.id)) + 1, name: b.name, description: b.description, created_at: new Date().toISOString() };
          set({ brands: [...get().brands, nb] });
        }
      },
      deleteBrand: (id) => set({ brands: get().brands.filter((x) => x.id !== id) }),
      upsertProduct: (p) => {
        if (p.id) {
          set({ products: get().products.map((x) => x.id === p.id ? { ...x, ...p } as Product : x) });
        } else {
          const np: Product = {
            id: Math.max(0, ...get().products.map((x) => x.id)) + 1,
            brand_id: p.brand_id, name: p.name, description: p.description, price: p.price,
            stock_quantity: p.stock_quantity, preorder_available: p.preorder_available,
            preorder_release_date: p.preorder_release_date, image_url: p.image_url || "linear-gradient(135deg,#1f1f23,#3a3a40)",
            is_active: p.is_active ?? true, created_at: new Date().toISOString(), rating: 0, review_count: 0,
          };
          set({ products: [...get().products, np] });
        }
      },
      deleteProduct: (id) => set({ products: get().products.filter((x) => x.id !== id) }),
      adjustStock: (product_id, delta, action) => {
        const p = get().products.find((x) => x.id === product_id); if (!p) return;
        const previous_stock = p.stock_quantity;
        const new_stock = Math.max(0, previous_stock + delta);
        const log: InventoryLog = {
          id: Math.max(0, ...get().inventoryLogs.map((x) => x.id)) + 1,
          product_id, action_type: action, quantity_changed: delta, previous_stock, new_stock,
          performed_by: get().currentUser?.id ?? 2, created_at: new Date().toISOString(),
        };
        set({
          products: get().products.map((x) => x.id === product_id ? { ...x, stock_quantity: new_stock } : x),
          inventoryLogs: [log, ...get().inventoryLogs],
        });
      },
      setUserActive: (user_id, active) => set({ users: get().users.map((u) => u.id === user_id ? { ...u, is_active: active } : u) }),
    }),
    {
      name: "phone-store-state-v2",
      partialize: (s) => ({ currentUser: s.currentUser, cart: s.cart, products: s.products, brands: s.brands, orders: s.orders, payments: s.payments, reviews: s.reviews, inventoryLogs: s.inventoryLogs, users: s.users }),
    }
  )
);

export const formatPrice = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);

export const formatDate = (s: string | null) => s ? new Date(s).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }) : "—";
