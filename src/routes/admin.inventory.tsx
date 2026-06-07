import { createFileRoute } from "@tanstack/react-router";
import { useApp, formatDate } from "@/lib/store";
import { useState } from "react";

export const Route = createFileRoute("/admin/inventory")({
  component: AdminInventory,
});

function AdminInventory() {
  const products = useApp((s) => s.products);
  const logs = useApp((s) => s.inventoryLogs);
  const adjustStock = useApp((s) => s.adjustStock);
  const [adjusting, setAdjusting] = useState<{ id: number; name: string } | null>(null);
  const [delta, setDelta] = useState(0);
  const [action, setAction] = useState<"RESTOCK" | "ADJUSTMENT">("RESTOCK");

  return (
    <div className="p-8 space-y-6">
      <header>
        <h1 className="text-3xl font-display font-bold">Inventory</h1>
        <p className="text-muted-foreground text-sm mt-1">Track stock levels and inventory movements.</p>
      </header>

      <div className="rounded-2xl bg-surface border border-border overflow-hidden">
        <div className="p-4 border-b border-border font-semibold">Stock levels</div>
        <table className="w-full text-sm">
          <thead className="text-left text-xs uppercase text-muted-foreground bg-background/40">
            <tr><th className="p-3">Product</th><th className="p-3">Stock</th><th className="p-3">Status</th><th className="p-3 w-32">Action</th></tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t border-border">
                <td className="p-3 font-medium">{p.name}</td>
                <td className="p-3">{p.stock_quantity}</td>
                <td className="p-3">
                  {p.stock_quantity === 0 ? <span className="text-destructive font-semibold">Out</span>
                    : p.stock_quantity < 10 ? <span className="text-warning font-semibold">Low</span>
                    : <span className="text-success">OK</span>}
                </td>
                <td className="p-3"><button onClick={() => { setAdjusting({ id: p.id, name: p.name }); setDelta(0); setAction("RESTOCK"); }} className="px-3 py-1.5 rounded-md bg-primary text-primary-foreground text-xs font-medium">Adjust</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="rounded-2xl bg-surface border border-border overflow-hidden">
        <div className="p-4 border-b border-border font-semibold">Movement history</div>
        <table className="w-full text-sm">
          <thead className="text-left text-xs uppercase text-muted-foreground bg-background/40">
            <tr><th className="p-3">Product</th><th className="p-3">Action</th><th className="p-3">Change</th><th className="p-3">Before → After</th><th className="p-3">When</th></tr>
          </thead>
          <tbody>
            {logs.map((l) => {
              const p = products.find((x) => x.id === l.product_id);
              return (
                <tr key={l.id} className="border-t border-border">
                  <td className="p-3">{p?.name}</td>
                  <td className="p-3"><span className={`px-2 py-0.5 rounded text-xs font-semibold ${l.action_type === "RESTOCK" ? "bg-success/15 text-success" : l.action_type === "SALE" ? "bg-primary/15 text-primary" : "bg-warning/15 text-warning"}`}>{l.action_type}</span></td>
                  <td className="p-3">{l.quantity_changed > 0 ? "+" : ""}{l.quantity_changed}</td>
                  <td className="p-3 text-muted-foreground">{l.previous_stock} → {l.new_stock}</td>
                  <td className="p-3 text-muted-foreground">{formatDate(l.created_at)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {adjusting && (
        <div className="fixed inset-0 bg-black/60 grid place-items-center z-50 p-4" onClick={() => setAdjusting(null)}>
          <form onSubmit={(e) => { e.preventDefault(); adjustStock(adjusting.id, delta, action); setAdjusting(null); }}
            onClick={(e) => e.stopPropagation()} className="bg-surface border border-border rounded-2xl p-6 w-full max-w-md space-y-4">
            <h3 className="font-display font-bold text-lg">Adjust stock</h3>
            <p className="text-sm text-muted-foreground">{adjusting.name}</p>
            <label className="block"><span className="text-xs text-muted-foreground">Action</span>
              <select value={action} onChange={(e) => setAction(e.target.value as "RESTOCK" | "ADJUSTMENT")} className="mt-1 w-full bg-background border border-border rounded-md px-3 py-2 text-sm">
                <option value="RESTOCK">Restock (positive)</option>
                <option value="ADJUSTMENT">Adjustment (+/-)</option>
              </select>
            </label>
            <label className="block"><span className="text-xs text-muted-foreground">Quantity change</span>
              <input type="number" required value={delta} onChange={(e) => setDelta(Number(e.target.value))} className="mt-1 w-full bg-background border border-border rounded-md px-3 py-2 text-sm" />
            </label>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setAdjusting(null)} className="px-4 py-2 rounded-md border border-border text-sm">Cancel</button>
              <button className="px-4 py-2 rounded-md bg-primary text-primary-foreground text-sm font-medium">Apply</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
