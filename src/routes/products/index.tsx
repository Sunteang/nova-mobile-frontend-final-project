import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useApp } from "@/lib/store";
import { ProductCard } from "@/components/ProductCard";
import { useMemo } from "react";

interface Search { q?: string; brand?: string; preorder?: string; sort?: string }

export const Route = createFileRoute("/products/")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    q: typeof s.q === "string" ? s.q : undefined,
    brand: typeof s.brand === "string" ? s.brand : undefined,
    preorder: typeof s.preorder === "string" ? s.preorder : undefined,
    sort: typeof s.sort === "string" ? s.sort : undefined,
  }),
  head: () => ({ meta: [{ title: "Shop smartphones — NovaMobile" }, { name: "description", content: "Browse all smartphones, filter by brand, and find your next device." }] }),
  component: Products,
});

function Products() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/products/" });
  const products = useApp((s) => s.products);
  const brands = useApp((s) => s.brands);

  const filtered = useMemo(() => {
    let list = products.filter((p) => p.is_active);
    if (search.q) list = list.filter((p) => p.name.toLowerCase().includes(search.q!.toLowerCase()));
    if (search.brand) list = list.filter((p) => p.brand_id === Number(search.brand));
    if (search.preorder === "1") list = list.filter((p) => p.preorder_available);
    if (search.sort === "price-asc") list.sort((a, b) => a.price - b.price);
    else if (search.sort === "price-desc") list.sort((a, b) => b.price - a.price);
    else if (search.sort === "rating") list.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    return list;
  }, [products, search]);

  const update = (patch: Partial<Search>) => navigate({ search: (p: Search) => ({ ...p, ...patch }) });

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
      <header className="mb-8">
        <h1 className="text-4xl font-display font-bold">
          {search.preorder === "1" ? "Preorders" : "All smartphones"}
        </h1>
        <p className="text-muted-foreground mt-1">
          {filtered.length} device{filtered.length === 1 ? "" : "s"} available
        </p>
      </header>

      <div className="grid lg:grid-cols-[260px_1fr] gap-8">
        <aside className="space-y-6">
          <div className="p-5 rounded-2xl bg-surface border border-border">
            <h3 className="font-semibold mb-3 text-sm">Search</h3>
            <input
              value={search.q ?? ""}
              onChange={(e) => update({ q: e.target.value || undefined })}
              placeholder="Product name..."
              className="w-full bg-background border border-border rounded-md px-3 py-2 text-sm"
            />
          </div>
          <div className="p-5 rounded-2xl bg-surface border border-border">
            <h3 className="font-semibold mb-3 text-sm">Brand</h3>
            <div className="space-y-2">
              <button
                onClick={() => update({ brand: undefined })}
                className={`block w-full text-left text-sm px-2 py-1.5 rounded ${search.brand ? "hover:bg-background" : "bg-primary/15 text-primary"}`}
              >
                All brands
              </button>
              {brands.map((b) => (
                <button
                  key={b.id}
                  onClick={() => update({ brand: String(b.id) })}
                  className={`block w-full text-left text-sm px-2 py-1.5 rounded ${search.brand === String(b.id) ? "bg-primary/15 text-primary" : "hover:bg-background"}`}
                >
                  {b.name}
                </button>
              ))}
            </div>
          </div>
          <div className="p-5 rounded-2xl bg-surface border border-border">
            <h3 className="font-semibold mb-3 text-sm">Availability</h3>
            <label className="flex items-center gap-2 text-sm cursor-pointer">
              <input
                type="checkbox"
                checked={search.preorder === "1"}
                onChange={(e) =>
                  update({
                    preorder: e.target.checked ? "1" : undefined,
                  })
                }
              />
              {" "}
              Preorder only
            </label>
          </div>
        </aside>

        <div>
          <div className="flex justify-end mb-4">
            <select
              value={search.sort ?? ""}
              onChange={(e) => update({ sort: e.target.value || undefined })}
              className="bg-surface border border-border rounded-md px-3 py-2 text-sm"
            >
              <option value="">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top rated</option>
            </select>
          </div>
          {filtered.length === 0 ? (
            <div className="text-center py-20 text-muted-foreground">
              No products match your filters.
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
