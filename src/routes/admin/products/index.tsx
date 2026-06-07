import { createFileRoute, Link } from "@tanstack/react-router";
import { useApp, formatPrice } from "@/lib/store";
import { useState } from "react";
import { Plus, Pencil, Trash2, Search } from "lucide-react";

export const Route = createFileRoute("/admin/products/")({
  component: AdminProducts,
});

function AdminProducts() {
  const products = useApp((s) => s.products);
  const brands = useApp((s) => s.brands);
  const deleteProduct = useApp((s) => s.deleteProduct);
  const upsertProduct = useApp((s) => s.upsertProduct);
  const [q, setQ] = useState("");
  const [brandFilter, setBrandFilter] = useState("");
  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);

  const filtered = products.filter((p) => (!q || p.name.toLowerCase().includes(q.toLowerCase())) && (!brandFilter || p.brand_id === Number(brandFilter)));

  const getStockClass = (quantity: number) => {
    if (quantity === 0) return "text-destructive";
    if (quantity < 10) return "text-warning";
    return "";
  };
  
  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-display font-bold">Products</h1>
          <p className="text-muted-foreground text-sm mt-1">{filtered.length} of {products.length} products</p>
        </div>
        <Link to="/admin/products/new" className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium"><Plus className="size-4" /> New product</Link>
      </div>

      <div className="flex flex-wrap items-center gap-3 p-4 rounded-xl bg-surface border border-border">
        <div className="relative flex-1 min-w-60">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products..." className="w-full bg-background border border-border rounded-md pl-9 pr-3 py-2 text-sm" />
        </div>
        <select value={brandFilter} onChange={(e) => setBrandFilter(e.target.value)} className="bg-background border border-border rounded-md px-3 py-2 text-sm">
          <option value="">All brands</option>
          {brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
        </select>
      </div>

      <div className="rounded-2xl bg-surface border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="text-left text-xs uppercase text-muted-foreground bg-background/40">
            <tr>
              <th className="p-3">Product</th><th className="p-3">Brand</th><th className="p-3">Price</th><th className="p-3">Stock</th><th className="p-3">Status</th><th className="p-3 w-32">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((p) => {
              const brand = brands.find((b) => b.id === p.brand_id);
              return (
                <tr key={p.id} className="border-t border-border hover:bg-background/30">
                  <td className="p-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-12 rounded shrink-0 overflow-hidden border border-border bg-muted">
                        <img
                          src={p.image_url}
                          alt={p.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-medium">{p.name}</div>
                        {p.preorder_available && (
                          <span className="text-[10px] text-accent">PREORDER</span>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="p-3">{brand?.name}</td>
                  <td className="p-3">{formatPrice(p.price)}</td>
                  <td className="p-3">
                    <span className={getStockClass(p.stock_quantity)}>{p.stock_quantity}</span>
                  </td>
                  <td className="p-3">
                    <button
                      onClick={() => upsertProduct({ ...p, is_active: !p.is_active })}
                      className={`px-2 py-0.5 rounded-full text-xs font-semibold ${p.is_active ? "bg-success/15 text-success" : "bg-muted text-muted-foreground"}`}
                    >
                      {p.is_active ? "Active" : "Inactive"}
                    </button>
                  </td>
                  <td className="p-3">
                    <div className="flex gap-1">
                      <Link
                        to="/admin/products/$id"
                        params={{ id: String(p.id) }}
                        className="p-2 rounded hover:bg-background"
                      >
                        <Pencil className="size-3.5" />
                      </Link>
                      <button
                        onClick={() => setConfirmDelete(p.id)}
                        className="p-2 rounded hover:bg-background text-destructive"
                      >
                        <Trash2 className="size-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
            {filtered.length === 0 && <tr><td colSpan={6} className="p-10 text-center text-muted-foreground">No products found.</td></tr>}
          </tbody>
        </table>
      </div>

      {confirmDelete !== null && (
        <div className="fixed inset-0 bg-black/60 grid place-items-center z-50 p-4" onClick={() => setConfirmDelete(null)}>
          <div className="bg-surface border border-border rounded-2xl p-6 max-w-sm" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-display font-bold text-lg">Delete product?</h3>
            <p className="text-sm text-muted-foreground mt-2">This action cannot be undone.</p>
            <div className="mt-6 flex gap-3 justify-end">
              <button onClick={() => setConfirmDelete(null)} className="px-4 py-2 rounded-md border border-border text-sm">Cancel</button>
              <button onClick={() => { deleteProduct(confirmDelete); setConfirmDelete(null); }} className="px-4 py-2 rounded-md bg-destructive text-destructive-foreground text-sm font-medium">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
