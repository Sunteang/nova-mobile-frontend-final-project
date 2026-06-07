import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useApp, formatPrice, formatDate } from "@/lib/store";
import { ProductCard, StarRating } from "@/components/ProductCard";
import { useState } from "react";
import { Check, ShoppingCart, CalendarClock, ShieldCheck, Truck } from "lucide-react";

export const Route = createFileRoute("/products/$id")({
  component: ProductDetail,
  notFoundComponent: () => <div className="mx-auto max-w-3xl px-6 py-20 text-center">Product not found.</div>,
});

function ProductDetail() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const products = useApp((s) => s.products);
  const brands = useApp((s) => s.brands);
  const reviews = useApp((s) => s.reviews);
  const users = useApp((s) => s.users);
  const addToCart = useApp((s) => s.addToCart);
  const user = useApp((s) => s.currentUser);
  const addReview = useApp((s) => s.addReview);

  const product = products.find((p) => p.id === Number(id));
  if (!product) throw notFound();
  const brand = brands.find((b) => b.id === product.brand_id);
  const productReviews = reviews.filter((r) => r.product_id === product.id);
  const related = products.filter((p) => p.brand_id === product.brand_id && p.id !== product.id).slice(0, 4);

  const [qty, setQty] = useState(1);
  const [rating, setRating] = useState(5);
  const [reviewText, setReviewText] = useState("");
  const [added, setAdded] = useState(false);

  const canBuy = product.preorder_available || product.stock_quantity > 0;

  const handleAdd = () => {
    addToCart(product.id, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };
  const handleBuy = () => { addToCart(product.id, qty); navigate({ to: "/cart" }); };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <nav className="text-xs text-muted-foreground mb-6">
        <Link to="/">Home</Link> / <Link to="/products">Shop</Link> / {product.name}
      </nav>

      <div className="grid lg:grid-cols-2 gap-12">
        <div className="space-y-4">
          <div className="aspect-square overflow-hidden rounded-2xl border border-border bg-surface">
            <img
              src={product.image_url}
              alt={product.name}
              className="w-full h-full object-contain p-6"
              onError={(e) => {
                e.currentTarget.src = "/placeholder-phone.png";
              }}
            />
          </div>

          <div className="grid grid-cols-4 gap-3">
            {[1, 2, 3, 4].map((i) => (
              <button
                key={i}
                type="button"
                className="aspect-square rounded-lg border border-border overflow-hidden hover:border-primary transition"
              >
                <img
                  src={product.image_url}
                  alt={`${product.name} ${i}`}
                  className="w-full h-full object-contain p-2"
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="text-sm text-primary font-semibold uppercase tracking-wider">
            {brand?.name}
          </div>
          <h1 className="text-4xl font-display font-bold mt-2">{product.name}</h1>
          <div className="mt-3 flex items-center gap-3">
            <StarRating value={product.rating ?? 0} />
            <span className="text-sm text-muted-foreground">
              {product.rating ?? 0} ({product.review_count ?? 0} reviews)
            </span>
          </div>
          <div className="mt-6 text-4xl font-display font-bold gradient-text">
            {formatPrice(product.price)}
          </div>

          {product.preorder_available ? (
            <div className="mt-4 p-4 rounded-xl bg-accent/10 border border-accent/30 flex items-start gap-3">
              <CalendarClock className="size-5 text-accent shrink-0 mt-0.5" />
              <div className="text-sm">
                <div className="font-semibold text-accent">Available for preorder</div>
                <div className="text-muted-foreground">
                  Estimated release:{" "}
                  <span className="text-foreground font-medium">
                    {formatDate(product.preorder_release_date)}
                  </span>
                  . Charged today, shipped at launch.
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-4 text-sm">
              {product.stock_quantity > 0 ? (
                <span className="inline-flex items-center gap-1.5 text-success">
                  <Check className="size-4" /> In stock ({product.stock_quantity} available)
                </span>
              ) : (
                <span className="text-destructive">Out of stock</span>
              )}
            </div>
          )}

          <p className="mt-6 text-muted-foreground leading-relaxed">{product.description}</p>

          <div className="mt-8 flex items-center gap-3">
            <div className="flex items-center border border-border rounded-lg">
              <button
                onClick={() => setQty(Math.max(1, qty - 1))}
                className="px-3 py-2.5 hover:bg-surface"
              >
                −
              </button>
              <span className="px-4 font-semibold">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="px-3 py-2.5 hover:bg-surface">
                +
              </button>
            </div>
            <button
              onClick={handleAdd}
              disabled={!canBuy}
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-border hover:bg-surface transition disabled:opacity-50"
            >
              {added ? (
                <>
                  <Check className="size-4" /> Added
                </>
              ) : (
                <>
                  <ShoppingCart className="size-4" /> Add to cart
                </>
              )}
            </button>
            <button
              onClick={handleBuy}
              disabled={!canBuy}
              className="flex-1 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium glow disabled:opacity-50 hover:opacity-90 transition"
            >
              {product.preorder_available ? "Preorder now" : "Buy now"}
            </button>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 text-sm">
            <div className="p-4 rounded-lg bg-surface border border-border flex items-center gap-3">
              <Truck className="size-5 text-primary" /> Free shipping
            </div>
            <div className="p-4 rounded-lg bg-surface border border-border flex items-center gap-3">
              <ShieldCheck className="size-5 text-primary" /> 2-year warranty
            </div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-20">
        <h2 className="text-2xl font-display font-bold mb-6">Customer reviews</h2>
        <div className="grid lg:grid-cols-[1fr_2fr] gap-8">
          <div className="p-6 rounded-2xl bg-surface border border-border h-fit">
            <div className="text-5xl font-display font-bold">
              {product.rating?.toFixed(1) ?? "—"}
            </div>
            <StarRating value={product.rating ?? 0} size={18} />
            <div className="text-sm text-muted-foreground mt-1">
              {productReviews.length} reviews
            </div>

            {user ? (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (reviewText.trim()) {
                    addReview(product.id, rating, reviewText);
                    setReviewText("");
                  }
                }}
                className="mt-6 space-y-3 border-t border-border pt-6"
              >
                <div>
                  <label htmlFor="rating-input" className="text-xs text-muted-foreground">
                    Your rating
                  </label>
                  <div id="rating-input" className="flex gap-1 mt-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <button
                        type="button"
                        key={i}
                        onClick={() => setRating(i)}
                        className={i <= rating ? "text-warning" : "text-muted-foreground/40"}
                      >
                        ★
                      </button>
                    ))}
                  </div>
                </div>
                <textarea
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  rows={3}
                  placeholder="Share your experience..."
                  className="w-full bg-background border border-border rounded-md p-2 text-sm"
                />
                <button className="w-full py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium">
                  Submit review
                </button>
              </form>
            ) : (
              <Link to="/login" className="mt-6 block text-sm text-primary hover:underline">
                Sign in to leave a review
              </Link>
            )}
          </div>

          <div className="space-y-4">
            {productReviews.length === 0 && (
              <div className="text-muted-foreground text-sm">
                No reviews yet — be the first to write one.
              </div>
            )}
            {productReviews.map((r) => {
              const u = users.find((x) => x.id === r.user_id);
              return (
                <div key={r.id} className="p-5 rounded-xl bg-surface border border-border">
                  <div className="flex items-center justify-between">
                    <div className="font-semibold text-sm">{u?.full_name ?? "Anonymous"}</div>
                    <div className="text-xs text-muted-foreground">{formatDate(r.created_at)}</div>
                  </div>
                  <StarRating value={r.rating} />
                  <p className="mt-2 text-sm text-muted-foreground">{r.review_text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="text-2xl font-display font-bold mb-6">More from {brand?.name}</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
