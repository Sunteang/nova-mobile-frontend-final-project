import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useApp, formatPrice } from "@/lib/store";
import { useEffect } from "react";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — NovaMobile" }] }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const navigate = useNavigate();
  const cart = useApp((s) => s.cart);
  const products = useApp((s) => s.products);
  const user = useApp((s) => s.currentUser);
  const placeOrder = useApp((s) => s.placeOrder);

  useEffect(() => { if (!user) navigate({ to: "/login" }); }, [user, navigate]);

  const items = cart.map((c) => ({ ...c, product: products.find((p) => p.id === c.product_id)! })).filter((i) => i.product);
  const subtotal = items.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 25;
  const total = subtotal + shipping;

  const handlePlace = (e: React.FormEvent) => {
    e.preventDefault();
    const order = placeOrder();
    if (order) navigate({ to: "/payment/$orderId", params: { orderId: String(order.id) } });
  };

  if (!user || items.length === 0) return null;

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-4xl font-display font-bold mb-8">Checkout</h1>
      <form onSubmit={handlePlace} className="grid lg:grid-cols-[1fr_400px] gap-10">
        <div className="space-y-6">
          <section className="p-6 rounded-2xl bg-surface border border-border">
            <h2 className="font-display font-semibold text-lg mb-4">Contact</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Full name" defaultValue={user.full_name} />
              <Field label="Email" defaultValue={user.email} type="email" />
            </div>
          </section>
          <section className="p-6 rounded-2xl bg-surface border border-border">
            <h2 className="font-display font-semibold text-lg mb-4">Shipping address</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Address" placeholder="123 Main St" className="sm:col-span-2" />
              <Field label="City" placeholder="Phnom Penh" />
              <Field label="Postal code" placeholder="12000" />
              <Field label="Phone" placeholder="+855 12 345 678" className="sm:col-span-2" />
            </div>
          </section>
          <section className="p-6 rounded-2xl bg-surface border border-border">
            <h2 className="font-display font-semibold text-lg mb-2">Payment method</h2>
            <p className="text-sm text-muted-foreground mb-4">You'll complete payment via secure bank QR on the next step.</p>
            <div className="p-4 rounded-lg border border-primary/50 bg-primary/5 flex items-center gap-3">
              <div className="size-10 rounded-md bg-primary/20 grid place-items-center text-primary font-bold">QR</div>
              <div>
                <div className="font-medium">Bank QR Payment</div>
                <div className="text-xs text-muted-foreground">Scan with any banking app</div>
              </div>
            </div>
          </section>
        </div>

        <aside className="p-6 rounded-2xl bg-surface border border-border h-fit space-y-4">
          <h2 className="font-display font-semibold text-lg">Order summary</h2>
          <div className="space-y-3 max-h-64 overflow-auto">
            {items.map((i) => (
              <div key={i.product_id} className="flex gap-3 text-sm">
                <div className="w-12 h-14 rounded shrink-0" style={{ background: i.product.image_url }} />
                <div className="flex-1 min-w-0">
                  <div className="truncate">{i.product.name}</div>
                  <div className="text-xs text-muted-foreground">Qty {i.quantity}</div>
                </div>
                <div>{formatPrice(i.product.price * i.quantity)}</div>
              </div>
            ))}
          </div>
          <div className="border-t border-border pt-3 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span></div>
            <div className="flex justify-between font-semibold text-base"><span>Total</span><span>{formatPrice(total)}</span></div>
          </div>
          <button className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-medium glow hover:opacity-90 transition">Place order</button>
          <Link to="/cart" className="block text-center text-sm text-muted-foreground hover:text-foreground">Back to cart</Link>
        </aside>
      </form>
    </div>
  );
}

function Field({ label, className = "", ...props }: { label: string; className?: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={`block ${className}`}>
      <span className="block text-xs text-muted-foreground mb-1">{label}</span>
      <input required {...props} className="w-full bg-background border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring/60" />
    </label>
  );
}
