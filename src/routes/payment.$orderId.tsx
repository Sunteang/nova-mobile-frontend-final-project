import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useApp, formatPrice, formatDate } from "@/lib/store";
import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Check, Loader2, Copy } from "lucide-react";

export const Route = createFileRoute("/payment/$orderId")({
  head: () => ({ meta: [{ title: "Payment — NovaMobile" }] }),
  component: PaymentPage,
});

function PaymentPage() {
  const { orderId } = Route.useParams();
  const navigate = useNavigate();
  const orders = useApp((s) => s.orders);
  const payments = useApp((s) => s.payments);
  const products = useApp((s) => s.products);
  const markOrderPaid = useApp((s) => s.markOrderPaid);

  const order = orders.find((o) => o.id === Number(orderId));
  const payment = payments.find((p) => p.order_id === Number(orderId));
  const [qrData, setQrData] = useState<string>("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!order) return;
    const payload = `BANKQR|NOVAMOBILE|ORDER:${order.id}|AMT:${order.total_amount}|REF:${payment?.id ?? ""}`;
    QRCode.toDataURL(payload, { margin: 1, width: 300, color: { dark: "#0f0f17", light: "#ffffff" } }).then(setQrData);
  }, [order, payment]);

  if (!order || !payment) return <div className="mx-auto max-w-2xl p-10 text-center">Order not found.</div>;

  const isPaid = payment.payment_status === "PAID";

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-display font-bold">Complete your payment</h1>
        <p className="text-muted-foreground mt-2 text-sm">Order #{order.id} · {formatPrice(order.total_amount)}</p>
      </div>

      <div className="p-8 rounded-3xl bg-surface border border-border">
        {isPaid ? (
          <div className="text-center py-10">
            <div className="size-16 mx-auto rounded-full bg-success/15 grid place-items-center"><Check className="size-8 text-success" /></div>
            <h2 className="mt-4 text-2xl font-display font-bold">Payment confirmed</h2>
            <p className="text-muted-foreground mt-2 text-sm">Paid on {formatDate(payment.paid_at)}</p>
            <div className="mt-6 flex gap-3 justify-center">
              <Link to="/account/orders/$id" params={{ id: String(order.id) }} className="px-5 py-2.5 rounded-lg bg-primary text-primary-foreground font-medium">View order</Link>
              <Link to="/products" className="px-5 py-2.5 rounded-lg border border-border">Continue shopping</Link>
            </div>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="text-center">
              <div className="inline-block p-4 rounded-2xl bg-white">
                {qrData ? <img src={qrData} alt="Payment QR" className="size-64" /> : <div className="size-64 grid place-items-center"><Loader2 className="size-8 animate-spin text-muted-foreground" /></div>}
              </div>
              <p className="text-xs text-muted-foreground mt-3">Scan with any banking app</p>
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="font-display font-semibold text-lg">Bank QR Payment</h3>
                <p className="text-sm text-muted-foreground mt-1">Open your banking app, scan the QR, and confirm the transfer. Payment status updates automatically.</p>
              </div>
              <div className="p-4 rounded-lg bg-background border border-border space-y-2 text-sm">
                <Row label="Amount" value={formatPrice(payment.amount)} bold />
                <Row label="Reference" value={`PAY-${payment.id}`} copy onCopy={() => { navigator.clipboard.writeText(`PAY-${payment.id}`); setCopied(true); setTimeout(() => setCopied(false), 1500); }} copied={copied} />
                <Row label="Order" value={`#${order.id}`} />
              </div>
              <button onClick={() => { markOrderPaid(order.id); }} className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-medium glow">
                I've completed payment
              </button>
              <button onClick={() => navigate({ to: "/account/orders" })} className="w-full py-2 text-sm text-muted-foreground hover:text-foreground">Pay later</button>
            </div>
          </div>
        )}
      </div>

      <details className="mt-6 p-5 rounded-xl bg-surface border border-border">
        <summary className="cursor-pointer font-medium">Order details</summary>
        <div className="mt-4 space-y-2 text-sm">
          {order.items.map((it) => {
            const p = products.find((x) => x.id === it.product_id);
            return (
              <div key={it.id} className="flex justify-between">
                <span>{p?.name} × {it.quantity}</span>
                <span>{formatPrice(it.subtotal)}</span>
              </div>
            );
          })}
          <div className="border-t border-border pt-2 mt-2 flex justify-between font-semibold">
            <span>Total</span><span>{formatPrice(order.total_amount)}</span>
          </div>
        </div>
      </details>
    </div>
  );
}

function Row({ label, value, bold, copy, onCopy, copied }: { label: string; value: string; bold?: boolean; copy?: boolean; onCopy?: () => void; copied?: boolean }) {
  return (
    <div className="flex justify-between items-center">
      <span className="text-muted-foreground">{label}</span>
      <span className={`flex items-center gap-2 ${bold ? "font-display font-bold text-base" : ""}`}>
        {value}
        {copy && <button type="button" onClick={onCopy} className="text-muted-foreground hover:text-foreground">{copied ? <Check className="size-3.5 text-success" /> : <Copy className="size-3.5" />}</button>}
      </span>
    </div>
  );
}
