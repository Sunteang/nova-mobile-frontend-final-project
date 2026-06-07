import { createFileRoute } from "@tanstack/react-router";
import { useApp, formatDate } from "@/lib/store";
import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import type { Brand } from "@/lib/types";

export const Route = createFileRoute("/admin/brands")({
  component: AdminBrands,
});

function AdminBrands() {
  const brands = useApp((s) => s.brands);
  const upsertBrand = useApp((s) => s.upsertBrand);
  const deleteBrand = useApp((s) => s.deleteBrand);
  const products = useApp((s) => s.products);
  const [editing, setEditing] = useState<Partial<Brand> | null>(null);

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-display font-bold">Brands</h1>
          <p className="text-muted-foreground text-sm mt-1">Manage brand catalog.</p>
        </div>
        <button onClick={() => setEditing({ name: "", description: "" })} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium"><Plus className="size-4" /> New brand</button>
      </div>

      <div className="rounded-2xl bg-surface border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead className="text-left text-xs uppercase text-muted-foreground bg-background/40">
            <tr><th className="p-3">Name</th><th className="p-3">Description</th><th className="p-3">Products</th><th className="p-3">Created</th><th className="p-3 w-24">Actions</th></tr>
          </thead>
          <tbody>
            {brands.map((b) => (
              <tr key={b.id} className="border-t border-border">
                <td className="p-3 font-medium">{b.name}</td>
                <td className="p-3 text-muted-foreground max-w-md truncate">{b.description}</td>
                <td className="p-3">{products.filter((p) => p.brand_id === b.id).length}</td>
                <td className="p-3 text-muted-foreground">{formatDate(b.created_at)}</td>
                <td className="p-3">
                  <div className="flex gap-1">
                    <button onClick={() => setEditing(b)} className="p-2 rounded hover:bg-background"><Pencil className="size-3.5" /></button>
                    <button onClick={() => { if (confirm(`Delete ${b.name}?`)) deleteBrand(b.id); }} className="p-2 rounded hover:bg-background text-destructive"><Trash2 className="size-3.5" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing && (
        <div className="fixed inset-0 bg-black/60 grid place-items-center z-50 p-4" onClick={() => setEditing(null)}>
          <form onSubmit={(e) => { e.preventDefault(); upsertBrand({ id: editing.id, name: editing.name!, description: editing.description ?? "" }); setEditing(null); }}
            onClick={(e) => e.stopPropagation()} className="bg-surface border border-border rounded-2xl p-6 w-full max-w-md space-y-4">
            <h3 className="font-display font-bold text-lg">{editing.id ? "Edit brand" : "New brand"}</h3>
            <label className="block"><span className="text-xs text-muted-foreground">Name</span>
              <input required value={editing.name ?? ""} onChange={(e) => setEditing({ ...editing, name: e.target.value })} className="mt-1 w-full bg-background border border-border rounded-md px-3 py-2 text-sm" /></label>
            <label className="block"><span className="text-xs text-muted-foreground">Description</span>
              <textarea rows={3} value={editing.description ?? ""} onChange={(e) => setEditing({ ...editing, description: e.target.value })} className="mt-1 w-full bg-background border border-border rounded-md px-3 py-2 text-sm" /></label>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setEditing(null)} className="px-4 py-2 rounded-md border border-border text-sm">Cancel</button>
              <button className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium">Save</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
