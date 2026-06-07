import { createFileRoute, Link } from "@tanstack/react-router";
import { useApp, formatPrice, formatDate } from "@/lib/store";
import type { OrderStatus } from "@/lib/types";

const statusColor: Record<OrderStatus, string> = {
  PENDING: "bg-warning/15 text-warning",
  PAID: "bg-accent/15 text-accent",
  PROCESSING: "bg-primary/15 text-primary",
  SHIPPED: "bg-accent/15 text-accent",
  DELIVERED: "bg-success/15 text-success",
  CANCELLED: "bg-destructive/15 text-destructive",
};

export const Route = createFileRoute("/account/orders/")({
  component: OrdersPage,
});

function OrdersPage() {
  const user = useApp((s) => s.currentUser)!;
  const orders = useApp((s) => s.orders).filter((o) => o.user_id === user.id);

  if (orders.length === 0) return <div className="p-10 text-center text-muted-foreground">No orders yet.</div>;

  return (
    <div className="space-y-4">
      <h2 className="font-display text-xl font-semibold">Your orders</h2>
      {orders.map((o) => (
        <Link key={o.id} to="/account/orders/$id" params={{ id: String(o.id) }}
          className="block p-5 rounded-xl bg-surface border border-border hover:border-primary/40 transition">
          <div className="flex items-center justify-between gap-4">
            <div>
              <div className="font-semibold">Order #{o.id}</div>
              <div className="text-xs text-muted-foreground mt-0.5">{formatDate(o.ordered_at)} · {o.items.length} item{o.items.length > 1 ? "s" : ""}</div>
            </div>
            <span className={`text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full ${statusColor[o.status]}`}>{o.status}</span>
            <div className="font-display font-bold">{formatPrice(o.total_amount)}</div>
          </div>
        </Link>
      ))}
    </div>
  );
}
