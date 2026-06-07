import { createFileRoute } from "@tanstack/react-router";
import { useApp, formatPrice, formatDate } from "@/lib/store";
import { Package, Tags, ShoppingCart, DollarSign, AlertTriangle, TrendingUp } from "lucide-react";

export const Route = createFileRoute("/admin/")({
  component: Dashboard,
});

function Dashboard() {
  const products = useApp((s) => s.products);
  const brands = useApp((s) => s.brands);
  const orders = useApp((s) => s.orders);
  const payments = useApp((s) => s.payments);
  const users = useApp((s) => s.users);
  const inventoryLogs = useApp((s) => s.inventoryLogs);

  const revenue = payments.filter((p) => p.payment_status === "PAID").reduce((s, p) => s + p.amount, 0);
  const pending = orders.filter((o) => o.status === "PENDING").length;
  const lowStock = products.filter((p) => p.stock_quantity > 0 && p.stock_quantity < 10);

  const stats = [
    { label: "Total revenue", value: formatPrice(revenue), icon: DollarSign, accent: "text-success" },
    { label: "Orders", value: orders.length, icon: ShoppingCart, accent: "text-primary" },
    { label: "Products", value: products.length, icon: Package, accent: "text-accent" },
    { label: "Brands", value: brands.length, icon: Tags, accent: "text-warning" },
  ];

  return (
    <div className="p-8 space-y-8">
      <header>
        <h1 className="text-3xl font-display font-bold">Dashboard</h1>
        <p className="text-muted-foreground text-sm mt-1">An overview of your store.</p>
      </header>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="p-5 rounded-2xl bg-surface border border-border">
            <div className="flex items-center justify-between">
              <div className="text-xs text-muted-foreground uppercase tracking-wider">{s.label}</div>
              <s.icon className={`size-5 ${s.accent}`} />
            </div>
            <div className="mt-3 text-3xl font-display font-bold">{s.value}</div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-surface border border-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold">Recent orders</h2>
            <TrendingUp className="size-4 text-success" />
          </div>
          <div className="space-y-3">
            {orders.slice(0, 5).map((o) => {
              const u = users.find((x) => x.id === o.user_id);
              return (
                <div key={o.id} className="flex items-center justify-between text-sm py-2 border-b border-border last:border-0">
                  <div>
                    <div className="font-medium">#{o.id} · {u?.full_name}</div>
                    <div className="text-xs text-muted-foreground">{formatDate(o.ordered_at)}</div>
                  </div>
                  <div className="text-right">
                    <div className="font-semibold">{formatPrice(o.total_amount)}</div>
                    <div className="text-xs text-muted-foreground">{o.status}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-surface border border-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold">Inventory alerts</h2>
            <AlertTriangle className="size-4 text-warning" />
          </div>
          {lowStock.length === 0 ? (
            <div className="text-sm text-muted-foreground">All products well stocked.</div>
          ) : (
            <div className="space-y-3">
              {lowStock.map((p) => (
                <div key={p.id} className="flex items-center justify-between text-sm">
                  <div>{p.name}</div>
                  <div className="text-warning font-semibold">{p.stock_quantity} left</div>
                </div>
              ))}
            </div>
          )}
          <div className="mt-4 pt-4 border-t border-border">
            <div className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Pending orders</div>
            <div className="font-display text-2xl font-bold">{pending}</div>
          </div>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-surface border border-border">
        <h2 className="font-display font-semibold mb-4">Recent inventory activity</h2>
        <div className="space-y-2 text-sm">
          {inventoryLogs.slice(0, 6).map((l) => {
            const p = products.find((x) => x.id === l.product_id);
            return (
              <div key={l.id} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                <div>
                  <span className={`px-2 py-0.5 rounded text-xs font-semibold mr-2 ${l.action_type === "RESTOCK" ? "bg-success/15 text-success" : l.action_type === "SALE" ? "bg-primary/15 text-primary" : "bg-warning/15 text-warning"}`}>{l.action_type}</span>
                  {p?.name}
                </div>
                <div className="text-muted-foreground">{l.quantity_changed > 0 ? "+" : ""}{l.quantity_changed} · stock: {l.new_stock}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
