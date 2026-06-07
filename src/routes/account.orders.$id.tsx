import { createFileRoute, Link } from "@tanstack/react-router";
import { useApp, formatPrice, formatDate } from "@/lib/store";

const steps = ["PENDING", "PAID", "PROCESSING", "SHIPPED", "DELIVERED"] as const;

export const Route = createFileRoute("/account/orders/$id")({
  component: OrderDetailPage,
});

function OrderDetailPage() {
  const { id } = Route.useParams();
  const orders = useApp((s) => s.orders);
  const products = useApp((s) => s.products);
  const payments = useApp((s) => s.payments);

  const order = orders.find((o) => o.id === Number(id));
  if (!order) return <div className="p-10 text-center">Order not found.</div>;
  const payment = payments.find((p) => p.order_id === order.id);
  const stepIdx = steps.indexOf(order.status as typeof steps[number]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link to="/account/orders" className="text-sm text-muted-foreground hover:text-foreground">← Back to orders</Link>
          <h2 className="font-display text-2xl font-bold mt-2">Order #{order.id}</h2>
          <div className="text-sm text-muted-foreground">Placed {formatDate(order.ordered_at)} · {order.order_type}</div>
        </div>
        {payment?.payment_status === "PENDING" && (
          <Link to="/payment/$orderId" params={{ orderId: String(order.id) }} className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium">Pay now</Link>
        )}
      </div>

      {/* Progress */}
      {order.status !== "CANCELLED" && (
        <div className="p-6 rounded-2xl bg-surface border border-border">
          <div className="flex items-center justify-between gap-2">
            {steps.map((s, i) => (
              <div key={s} className="flex-1 flex flex-col items-center text-center">
                <div className={`size-8 rounded-full grid place-items-center text-xs font-bold ${i <= stepIdx ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground"}`}>{i + 1}</div>
                <div className={`mt-2 text-[10px] uppercase tracking-wider ${i <= stepIdx ? "text-foreground" : "text-muted-foreground"}`}>{s}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="p-6 rounded-2xl bg-surface border border-border space-y-3">
        <h3 className="font-semibold">Items</h3>
        {order.items.map((it) => {
          const p = products.find((x) => x.id === it.product_id);
          return (
            <div key={it.id} className="flex items-center gap-4">
              <div className="w-12 h-14 rounded" style={{ background: p?.image_url }} />
              <div className="flex-1">
                <div className="font-medium">{p?.name}</div>
                <div className="text-xs text-muted-foreground">Qty {it.quantity} · {formatPrice(it.unit_price)} each</div>
              </div>
              <div className="font-semibold">{formatPrice(it.subtotal)}</div>
            </div>
          );
        })}
        <div className="border-t border-border pt-3 flex justify-between font-display font-bold">
          <span>Total</span><span>{formatPrice(order.total_amount)}</span>
        </div>
      </div>

      {payment && (
        <div className="p-6 rounded-2xl bg-surface border border-border">
          <h3 className="font-semibold mb-3">Payment</h3>
          <div className="grid sm:grid-cols-3 gap-3 text-sm">
            <div><div className="text-xs text-muted-foreground">Method</div><div>{payment.payment_method}</div></div>
            <div><div className="text-xs text-muted-foreground">Status</div><div className="font-semibold">{payment.payment_status}</div></div>
            <div><div className="text-xs text-muted-foreground">Paid at</div><div>{formatDate(payment.paid_at)}</div></div>
          </div>
        </div>
      )}
    </div>
  );
}
