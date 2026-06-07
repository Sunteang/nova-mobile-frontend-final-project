import type { Brand, Product, Order, Payment, Review, User, InventoryLog } from "./types";

export const brands: Brand[] = [
  { id: 1, name: "Apple", description: "Premium iPhones engineered with industry-leading silicon and a refined iOS ecosystem.", created_at: "2024-01-12T10:00:00Z" },
  { id: 2, name: "Samsung", description: "Flagship Galaxy devices blending bold design with cutting-edge displays and cameras.", created_at: "2024-01-12T10:00:00Z" },
  { id: 3, name: "Xiaomi", description: "Performance-first smartphones offering flagship specs at remarkable value.", created_at: "2024-01-15T10:00:00Z" },
  { id: 4, name: "Google", description: "Pixel devices built around AI-first software and clean Android experiences.", created_at: "2024-02-01T10:00:00Z" },
  { id: 5, name: "OnePlus", description: "Fast, fluid Android phones tuned for power users and enthusiasts.", created_at: "2024-02-10T10:00:00Z" },
];

export const products: Product[] = [
  { id: 1, brand_id: 1, name: "iPhone 15 Pro Max", description: "Titanium design, A17 Pro chip, and a pro-grade triple camera with 5x telephoto.", price: 1299, stock_quantity: 24, preorder_available: false, preorder_release_date: null, image_url: "https://khmersamnang.com/wp-content/uploads/2024/06/15-white.png", is_active: true, created_at: "2024-03-01T10:00:00Z", rating: 4.8, review_count: 142 },
  { id: 2, brand_id: 1, name: "iPhone 15", description: "Dynamic Island, 48MP main camera, and USB-C in a vibrant aluminum body.", price: 799, stock_quantity: 50, preorder_available: false, preorder_release_date: null, image_url: "https://khmersamnang.com/wp-content/uploads/2024/06/15plus-pink.png", is_active: true, created_at: "2024-03-05T10:00:00Z", rating: 4.6, review_count: 98 },
  { id: 3, brand_id: 1, name: "iPhone 16 Pro", description: "Next-gen A18 Pro, larger 6.3\" ProMotion display and Apple Intelligence.", price: 1199, stock_quantity: 0, preorder_available: true, preorder_release_date: "2026-09-20", image_url: "https://www.apple.com/newsroom/images/2024/09/apple-debuts-iphone-16-pro-and-iphone-16-pro-max/article/Apple-iPhone-16-Pro-hero-240909_inline.jpg.large.jpg", is_active: true, created_at: "2024-08-01T10:00:00Z", rating: 5, review_count: 12 },
  { id: 4, brand_id: 2, name: "Galaxy S24 Ultra", description: "Built-in S Pen, 200MP camera, and a stunning titanium frame with Galaxy AI.", price: 1399, stock_quantity: 18, preorder_available: false, preorder_release_date: null, image_url: "https://www.plug.tech/cdn/shop/files/SamsungGalaxyS24UltraTitaniumViolet_Dual.png?v=1743091345", is_active: true, created_at: "2024-02-15T10:00:00Z", rating: 4.7, review_count: 211 },
  { id: 5, brand_id: 2, name: "Galaxy S24", description: "Compact flagship with Snapdragon 8 Gen 3 and a brilliant Dynamic AMOLED 2X.", price: 899, stock_quantity: 32, preorder_available: false, preorder_release_date: null, image_url: "https://i5.walmartimages.com/seo/Samsung-Galaxy-S24-256GB-US-Version-Unlocked-Android-Smartphone-with-50MP-Camera-8K-Video-Long-Battery-Marble-Gray_c70f133f-968b-459c-ad11-bef1e287b7ea.db451ef78808754c12262de42fb341c6.jpeg", is_active: true, created_at: "2024-02-15T10:00:00Z", rating: 4.5, review_count: 67 },
  { id: 6, brand_id: 2, name: "Galaxy Z Fold 6", description: "Foldable productivity powerhouse with multitasking and dual displays.", price: 1899, stock_quantity: 8, preorder_available: false, preorder_release_date: null, image_url: "https://www.tech21.com/cdn/shop/files/ac98b408-3db8-4de0-925a-9c8ae82f4029.jpg?v=1721134648", is_active: true, created_at: "2024-07-20T10:00:00Z", rating: 4.4, review_count: 34 },
  { id: 7, brand_id: 3, name: "Xiaomi 14 Ultra", description: "Leica quadruple camera, Snapdragon 8 Gen 3 and a stunning LTPO display.", price: 1099, stock_quantity: 22, preorder_available: false, preorder_release_date: null, image_url: "https://i02.appmifile.com/91_operatorx_operatorx_opx/24/02/2024/4eafcd40186edde466860564f9ff71e9.png", is_active: true, created_at: "2024-04-10T10:00:00Z", rating: 4.6, review_count: 78 },
  { id: 8, brand_id: 3, name: "Redmi Note 13 Pro", description: "200MP camera and 120Hz AMOLED at an unbeatable price point.", price: 349, stock_quantity: 120, preorder_available: false, preorder_release_date: null, image_url: "https://i0.wp.com/mstore.ie/wp-content/uploads/2024/01/Redmi-Note-13-Pro-5G-Black.webp?fit=1600%2C1600&ssl=1", is_active: true, created_at: "2024-05-01T10:00:00Z", rating: 4.3, review_count: 256 },
  { id: 9, brand_id: 3, name: "Xiaomi 15 Pro", description: "Upcoming flagship with Snapdragon 8 Elite and Leica imaging.", price: 1199, stock_quantity: 0, preorder_available: true, preorder_release_date: "2026-08-15", image_url: "https://www.geekwills.com/media/catalog/product/cache/3776a2742e3f0721078dacd68401f696/x/i/xiaomi_15_pro.png", is_active: true, created_at: "2024-09-01T10:00:00Z", rating: 0, review_count: 0 },
  { id: 10, brand_id: 4, name: "Pixel 8 Pro", description: "AI-powered camera, Tensor G3 and seven years of OS updates.", price: 999, stock_quantity: 15, preorder_available: false, preorder_release_date: null, image_url: "https://i5.walmartimages.com/seo/Google-Pixel-Pixel-8-Pro-5G-128GB-Smartphone-Unlocked-Brown_0e78530d-1d64-4a0b-8908-0a2d2fddd685.1d982c229dab89765ed08c10fdf1c5b0.jpeg", is_active: true, created_at: "2024-03-20T10:00:00Z", rating: 4.7, review_count: 145 },
  { id: 11, brand_id: 5, name: "OnePlus 12", description: "Hasselblad cameras, 100W charging and 5400mAh battery.", price: 799, stock_quantity: 28, preorder_available: false, preorder_release_date: null, image_url: "https://image01.oneplus.net/media/202405/28/b96848b7acd10dafde32203d12f6fea7.png", is_active: true, created_at: "2024-04-25T10:00:00Z", rating: 4.5, review_count: 89 },
  { id: 12, brand_id: 4, name: "Pixel 9 Pro", description: "Gemini-powered AI experiences and a refined matte design.", price: 1099, stock_quantity: 0, preorder_available: true, preorder_release_date: "2026-07-10", image_url: "https://api.priceinkenya.com/media/137343/conversions/Google-Pixel-9-Pro-Fold-d-original.webp", is_active: true, created_at: "2024-09-12T10:00:00Z", rating: 0, review_count: 0 },
];

export const users: User[] = [
  { id: 1, full_name: "Demo Customer", email: "customer@demo.com", role: "CUSTOMER", is_active: true, created_at: "2024-01-01T00:00:00Z" },
  { id: 2, full_name: "Admin User", email: "admin@demo.com", role: "ADMIN", is_active: true, created_at: "2024-01-01T00:00:00Z" },
  { id: 3, full_name: "Lim Sokha", email: "sokha@example.com", role: "CUSTOMER", is_active: true, created_at: "2024-03-12T00:00:00Z" },
  { id: 4, full_name: "Vann Sengmey", email: "sengmey@example.com", role: "CUSTOMER", is_active: true, created_at: "2024-04-02T00:00:00Z" },
];

export const orders: Order[] = [
  {
    id: 1001, user_id: 1, order_type: "ORDER", status: "DELIVERED", total_amount: 1299, ordered_at: "2024-09-15T10:00:00Z",
    items: [{ id: 1, order_id: 1001, product_id: 1, quantity: 1, unit_price: 1299, subtotal: 1299 }],
  },
  {
    id: 1002, user_id: 1, order_type: "ORDER", status: "SHIPPED", total_amount: 1248, ordered_at: "2024-10-04T10:00:00Z",
    items: [
      { id: 2, order_id: 1002, product_id: 8, quantity: 2, unit_price: 349, subtotal: 698 },
      { id: 3, order_id: 1002, product_id: 5, quantity: 1, unit_price: 899, subtotal: 899 },
    ],
  },
  {
    id: 1003, user_id: 3, order_type: "PREORDER", status: "PENDING", total_amount: 1199, ordered_at: "2024-10-10T10:00:00Z",
    items: [{ id: 4, order_id: 1003, product_id: 3, quantity: 1, unit_price: 1199, subtotal: 1199 }],
  },
  {
    id: 1004, user_id: 4, order_type: "ORDER", status: "PROCESSING", total_amount: 799, ordered_at: "2024-10-12T10:00:00Z",
    items: [{ id: 5, order_id: 1004, product_id: 11, quantity: 1, unit_price: 799, subtotal: 799 }],
  },
];

export const payments: Payment[] = [
  { id: 5001, order_id: 1001, payment_method: "Bank QR", amount: 1299, payment_status: "PAID", paid_at: "2024-09-15T10:05:00Z" },
  { id: 5002, order_id: 1002, payment_method: "Bank QR", amount: 1248, payment_status: "PAID", paid_at: "2024-10-04T10:08:00Z" },
  { id: 5003, order_id: 1003, payment_method: "Bank QR", amount: 1199, payment_status: "PENDING", paid_at: null },
  { id: 5004, order_id: 1004, payment_method: "Bank QR", amount: 799, payment_status: "PAID", paid_at: "2024-10-12T10:09:00Z" },
];

export const reviews: Review[] = [
  { id: 1, product_id: 1, user_id: 1, rating: 5, review_text: "Absolutely the best iPhone I've owned. The titanium feels incredible.", created_at: "2024-09-20T10:00:00Z" },
  { id: 2, product_id: 1, user_id: 3, rating: 4, review_text: "Camera is fantastic, battery life could be slightly better.", created_at: "2024-09-22T10:00:00Z" },
  { id: 3, product_id: 4, user_id: 4, rating: 5, review_text: "S Pen is a game changer. Display is gorgeous.", created_at: "2024-08-15T10:00:00Z" },
  { id: 4, product_id: 8, user_id: 1, rating: 4, review_text: "Insane value for the price. Highly recommended.", created_at: "2024-10-06T10:00:00Z" },
  { id: 5, product_id: 10, user_id: 3, rating: 5, review_text: "AI features are genuinely useful day-to-day.", created_at: "2024-07-12T10:00:00Z" },
];

export const inventoryLogs: InventoryLog[] = [
  { id: 1, product_id: 1, action_type: "RESTOCK", quantity_changed: 30, previous_stock: 0, new_stock: 30, performed_by: 2, created_at: "2024-09-01T10:00:00Z" },
  { id: 2, product_id: 1, action_type: "SALE", quantity_changed: -6, previous_stock: 30, new_stock: 24, performed_by: 2, created_at: "2024-09-20T10:00:00Z" },
  { id: 3, product_id: 8, action_type: "RESTOCK", quantity_changed: 150, previous_stock: 0, new_stock: 150, performed_by: 2, created_at: "2024-09-05T10:00:00Z" },
  { id: 4, product_id: 8, action_type: "SALE", quantity_changed: -30, previous_stock: 150, new_stock: 120, performed_by: 2, created_at: "2024-10-06T10:00:00Z" },
  { id: 5, product_id: 4, action_type: "ADJUSTMENT", quantity_changed: -2, previous_stock: 20, new_stock: 18, performed_by: 2, created_at: "2024-10-01T10:00:00Z" },
];
