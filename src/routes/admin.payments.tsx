import { createFileRoute } from "@tanstack/react-router";
import { useApp, formatPrice, formatDate } from "@/lib/store";

export const Route = createFileRoute("/admin/payments")({
  component: AdminPayments,
});

function AdminPayments() {
  const payments = useApp((s) => s.payments);
  const orders = useApp((s) => s.orders);
  const users = useApp((s) => s.users);

  return (
    <div className="p-8 space-y-6">
      <header>
        <h1 className="text-3xl font-display font-bold">Payments</h1>
        <p className="text-muted-foreground text-sm mt-1">All payment transactions.</p>
      </header>
      <div className="rounded-2xl bg-surface border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="text-left text-xs uppercase text-muted-foreground bg-background/40">
            <tr><th className="p-3">Payment</th><th className="p-3">Order</th><th className="p-3">Customer</th><th className="p-3">Method</th><th className="p-3">Amount</th><th className="p-3">Status</th><th className="p-3">Paid</th></tr>
          </thead>
          <tbody>
            {payments.map((p) => {
              const o = orders.find((x) => x.id === p.order_id);
              const u = users.find((x) => x.id === o?.user_id);
              return (
                <tr key={p.id} className="border-t border-border">
                  <td className="p-3 font-mono">PAY-{p.id}</td>
                  <td className="p-3">#{p.order_id}</td>
                  <td className="p-3">{u?.full_name ?? "—"}</td>
                  <td className="p-3">{p.payment_method}</td>
                  <td className="p-3 font-semibold">{formatPrice(p.amount)}</td>
                  <td className="p-3"><span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${p.payment_status === "PAID" ? "bg-success/15 text-success" : p.payment_status === "FAILED" ? "bg-destructive/15 text-destructive" : "bg-warning/15 text-warning"}`}>{p.payment_status}</span></td>
                  <td className="p-3 text-muted-foreground">{formatDate(p.paid_at)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
