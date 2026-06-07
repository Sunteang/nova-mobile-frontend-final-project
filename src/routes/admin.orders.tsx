import { createFileRoute } from "@tanstack/react-router";
import { useApp, formatPrice, formatDate } from "@/lib/store";
import { useState } from "react";
import type { OrderStatus } from "@/lib/types";

const statuses: OrderStatus[] = ["PENDING", "PAID", "PROCESSING", "SHIPPED", "DELIVERED", "CANCELLED"];

export const Route = createFileRoute("/admin/orders")({
  component: AdminOrders,
});

function AdminOrders() {
  const orders = useApp((s) => s.orders);
  const users = useApp((s) => s.users);
  const updateOrderStatus = useApp((s) => s.updateOrderStatus);
  const [filter, setFilter] = useState<string>("");

  const filtered = filter ? orders.filter((o) => o.status === filter) : orders;

  return (
    <div className="p-8 space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold">Orders</h1>
          <p className="text-muted-foreground text-sm mt-1">{filtered.length} order{filtered.length !== 1 ? "s" : ""}</p>
        </div>
        <select value={filter} onChange={(e) => setFilter(e.target.value)} className="bg-surface border border-border rounded-md px-3 py-2 text-sm">
          <option value="">All statuses</option>
          {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </header>

      <div className="rounded-2xl bg-surface border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="text-left text-xs uppercase text-muted-foreground bg-background/40">
            <tr><th className="p-3">Order</th><th className="p-3">Customer</th><th className="p-3">Type</th><th className="p-3">Total</th><th className="p-3">Date</th><th className="p-3 w-40">Status</th></tr>
          </thead>
          <tbody>
            {filtered.map((o) => {
              const u = users.find((x) => x.id === o.user_id);
              return (
                <tr key={o.id} className="border-t border-border">
                  <td className="p-3 font-medium">#{o.id}</td>
                  <td className="p-3">{u?.full_name}<div className="text-xs text-muted-foreground">{u?.email}</div></td>
                  <td className="p-3"><span className={`px-2 py-0.5 rounded text-xs font-semibold ${o.order_type === "PREORDER" ? "bg-accent/15 text-accent" : "bg-secondary text-foreground"}`}>{o.order_type}</span></td>
                  <td className="p-3 font-semibold">{formatPrice(o.total_amount)}</td>
                  <td className="p-3 text-muted-foreground">{formatDate(o.ordered_at)}</td>
                  <td className="p-3">
                    <select value={o.status} onChange={(e) => updateOrderStatus(o.id, e.target.value as OrderStatus)}
                      className="bg-background border border-border rounded-md px-2 py-1 text-xs w-full">
                      {statuses.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
