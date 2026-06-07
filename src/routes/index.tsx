import { createFileRoute, Link } from "@tanstack/react-router";
import { useApp } from "@/lib/store";
import { ProductCard, StarRating } from "@/components/ProductCard";
import { ArrowRight, ShieldCheck, Truck, RotateCcw, Sparkles } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "NovaMobile — Premium Smartphones & Preorders" },
      { name: "description", content: "Discover flagship phones from Apple, Samsung, Xiaomi and more. Preorder upcoming releases with secure QR payments." },
    ],
  }),
  component: Home,
});

function Home() {
  const products = useApp((s) => s.products);
  const brands = useApp((s) => s.brands);
  const reviews = useApp((s) => s.reviews);
  const users = useApp((s) => s.users);

  const featured = products.filter((p) => p.is_active).slice(0, 8);
  const newArrivals = [...products].sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at)).slice(0, 4);
  const preorders = products.filter((p) => p.preorder_available);
  const hero = products.find((p) => p.id === 3) ?? products[0];

  return (
    <div>
      {/* Hero */}
      <section className="relative gradient-surface overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface border border-border text-xs font-medium">
              <Sparkles className="size-3 text-accent" /> New iPhone 16 Pro now available for preorder
            </span>
            <h1 className="mt-5 text-5xl lg:text-7xl font-display font-bold leading-[1.05]">
              The future <br /> fits in your <span className="gradient-text">palm.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-lg">
              Shop the latest flagship smartphones from the brands you love. Authentic devices, fast shipping, and frictionless QR payments.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-primary text-primary-foreground font-medium glow hover:opacity-90 transition">
                Shop now <ArrowRight className="size-4" />
              </Link>
              <Link to="/products" search={{ preorder: "1" } as never} className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-border hover:bg-surface transition">
                Browse preorders
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-3 gap-6 max-w-md">
              <div><div className="text-2xl font-display font-bold">{products.length}+</div><div className="text-xs text-muted-foreground">Devices</div></div>
              <div><div className="text-2xl font-display font-bold">{brands.length}</div><div className="text-xs text-muted-foreground">Brands</div></div>
              <div><div className="text-2xl font-display font-bold">4.8★</div><div className="text-xs text-muted-foreground">Avg rating</div></div>
            </div>
          </div>
          <div className="relative">
            <div className="aspect-square max-w-md mx-auto rounded-3xl overflow-hidden border border-border bg-surface glow">
              <img
                src={hero.image_url}
                alt={hero.name}
                className="w-full h-full object-contain p-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y border-border/60 bg-surface/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-sm">
          {[
            { icon: Truck, label: "Free shipping", sub: "On orders over $500" },
            { icon: ShieldCheck, label: "2-year warranty", sub: "On all devices" },
            { icon: RotateCcw, label: "14-day returns", sub: "Hassle-free" },
            { icon: Sparkles, label: "Authentic only", sub: "Certified sellers" },
          ].map((f, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="size-10 grid place-items-center rounded-lg bg-primary/10 text-primary"><f.icon className="size-5" /></div>
              <div><div className="font-medium">{f.label}</div><div className="text-xs text-muted-foreground">{f.sub}</div></div>
            </div>
          ))}
        </div>
      </section>

      {/* Brands */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-display font-bold">Shop by brand</h2>
            <p className="text-muted-foreground text-sm mt-1">Top-tier manufacturers, all in one place.</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {brands.map((b) => (
            <Link key={b.id} to="/products" search={{ brand: String(b.id) } as never}
              className="p-6 rounded-2xl border border-border bg-surface hover:border-primary/50 transition group">
              <div className="font-display text-xl font-bold mb-1 group-hover:text-primary transition">{b.name}</div>
              <div className="text-xs text-muted-foreground line-clamp-2">{b.description}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h2 className="text-3xl font-display font-bold">Featured smartphones</h2>
            <p className="text-muted-foreground text-sm mt-1">Hand-picked flagships from this season.</p>
          </div>
          <Link to="/products" className="text-sm text-primary hover:underline inline-flex items-center gap-1">View all <ArrowRight className="size-4" /></Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Preorder banner */}
      {preorders.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="rounded-3xl p-10 lg:p-14 bg-linear-to-br from-primary/20 via-surface to-accent/10 border border-border relative overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-accent">Preorder open</span>
                <h2 className="mt-2 text-4xl font-display font-bold">Be first in line for what's next.</h2>
                <p className="mt-3 text-muted-foreground max-w-md">Reserve upcoming releases today and have them shipped the moment they launch.</p>
                <Link to="/products" search={{ preorder: "1" } as never} className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-foreground text-background font-medium hover:opacity-90 transition">
                  Browse preorders <ArrowRight className="size-4" />
                </Link>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {preorders.slice(0, 3).map((p) => (
                  <Link
                    key={p.id}
                    to="/products/$id"
                    params={{ id: String(p.id) }}
                    className="aspect-[3/4] rounded-2xl overflow-hidden border border-border bg-surface hover:border-primary transition"
                  >
                    <img
                      src={p.image_url}
                      alt={p.name}
                      className="w-full h-full object-contain p-4"
                    />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* New arrivals */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-display font-bold mb-8">New arrivals</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>

      {/* Reviews */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-display font-bold mb-8">What customers are saying</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {reviews.slice(0, 3).map((r) => {
            const u = users.find((x) => x.id === r.user_id);
            const p = products.find((x) => x.id === r.product_id);
            return (
              <div key={r.id} className="p-6 rounded-2xl bg-surface border border-border">
                <StarRating value={r.rating} />
                <p className="mt-3 text-sm">"{r.review_text}"</p>
                <div className="mt-4 text-xs text-muted-foreground">
                  <div className="font-semibold text-foreground">{u?.full_name ?? "Verified buyer"}</div>
                  <div>on {p?.name}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
