import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useApp, formatPrice } from "@/lib/store";
import { Trash2, ShoppingBag } from "lucide-react";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Cart — NovaMobile" }] }),
  component: CartPage,
});

function CartPage() {
  const navigate = useNavigate();
  const cart = useApp((s) => s.cart);
  const products = useApp((s) => s.products);
  const updateCartQty = useApp((s) => s.updateCartQty);
  const removeFromCart = useApp((s) => s.removeFromCart);
  const user = useApp((s) => s.currentUser);

  const items = cart.map((c) => ({ ...c, product: products.find((p) => p.id === c.product_id)! })).filter((i) => i.product);
  const subtotal = items.reduce((s, i) => s + i.product.price * i.quantity, 0);
  const shipping = subtotal > 500 || subtotal === 0 ? 0 : 25;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-24 text-center">
        <ShoppingBag className="size-16 mx-auto text-muted-foreground/40" />
        <h1 className="mt-4 text-2xl font-display font-bold">Your cart is empty</h1>
        <p className="text-muted-foreground mt-2">Discover phones you'll love.</p>
        <Link to="/products" className="mt-6 inline-block px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium">Shop now</Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-4xl font-display font-bold mb-8">Shopping cart</h1>
      <div className="grid lg:grid-cols-[1fr_400px] gap-10">
        <div className="space-y-4">
          {items.map((i) => (
            <div key={i.product_id} className="flex gap-4 p-4 rounded-xl bg-surface border border-border">
              <div className="w-24 h-28 rounded-lg shrink-0" style={{ background: i.product.image_url }} />
              <div className="flex-1 min-w-0">
                <Link to="/products/$id" params={{ id: String(i.product.id) }} className="font-semibold hover:text-primary">{i.product.name}</Link>
                {i.product.preorder_available && <div className="text-xs text-accent mt-1">Preorder</div>}
                <div className="text-sm text-muted-foreground mt-1">{formatPrice(i.product.price)} each</div>
                <div className="mt-3 flex items-center gap-3">
                  <div className="flex items-center border border-border rounded-md">
                    <button onClick={() => updateCartQty(i.product_id, i.quantity - 1)} className="px-2.5 py-1 hover:bg-background">−</button>
                    <span className="px-3 text-sm">{i.quantity}</span>
                    <button onClick={() => updateCartQty(i.product_id, i.quantity + 1)} className="px-2.5 py-1 hover:bg-background">+</button>
                  </div>
                  <button onClick={() => removeFromCart(i.product_id)} className="text-muted-foreground hover:text-destructive"><Trash2 className="size-4" /></button>
                </div>
              </div>
              <div className="font-display font-semibold">{formatPrice(i.product.price * i.quantity)}</div>
            </div>
          ))}
        </div>

        <aside className="p-6 rounded-2xl bg-surface border border-border h-fit space-y-4">
          <h2 className="font-display font-semibold text-lg">Order summary</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Subtotal</span><span>{formatPrice(subtotal)}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Shipping</span><span>{shipping === 0 ? "Free" : formatPrice(shipping)}</span></div>
            <div className="border-t border-border pt-2 mt-2 flex justify-between font-semibold text-base"><span>Total</span><span>{formatPrice(total)}</span></div>
          </div>
          <button onClick={() => user ? navigate({ to: "/checkout" }) : navigate({ to: "/login" })}
            className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-medium glow hover:opacity-90 transition">
            {user ? "Proceed to checkout" : "Sign in to checkout"}
          </button>
          <Link to="/products" className="block text-center text-sm text-muted-foreground hover:text-foreground">Continue shopping</Link>
        </aside>
      </div>
    </div>
  );
}
