import { createFileRoute } from "@tanstack/react-router";
import { useApp, formatPrice, formatDate } from "@/lib/store";

export const Route = createFileRoute("/account/payments")({
  component: PaymentsPage,
});

function PaymentsPage() {
  const user = useApp((s) => s.currentUser)!;
  const orders = useApp((s) => s.orders).filter((o) => o.user_id === user.id);
  const payments = useApp((s) => s.payments).filter((p) => orders.some((o) => o.id === p.order_id));

  return (
    <div className="space-y-4">
      <h2 className="font-display text-xl font-semibold">Payment history</h2>
      <div className="rounded-2xl bg-surface border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="text-left text-xs uppercase text-muted-foreground bg-background/40">
            <tr><th className="p-3">Payment</th><th className="p-3">Order</th><th className="p-3">Method</th><th className="p-3">Amount</th><th className="p-3">Status</th><th className="p-3">Paid</th></tr>
          </thead>
          <tbody>
            {payments.map((p) => (
              <tr key={p.id} className="border-t border-border">
                <td className="p-3 font-mono">PAY-{p.id}</td>
                <td className="p-3">#{p.order_id}</td>
                <td className="p-3">{p.payment_method}</td>
                <td className="p-3">{formatPrice(p.amount)}</td>
                <td className="p-3"><span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${p.payment_status === "PAID" ? "bg-success/15 text-success" : "bg-warning/15 text-warning"}`}>{p.payment_status}</span></td>
                <td className="p-3 text-muted-foreground">{formatDate(p.paid_at)}</td>
              </tr>
            ))}
            {payments.length === 0 && <tr><td colSpan={6} className="p-8 text-center text-muted-foreground">No payments yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
