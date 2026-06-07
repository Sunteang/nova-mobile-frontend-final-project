import { useApp } from "@/lib/store";
import type { Product } from "@/lib/types";
import { Upload } from "lucide-react";
import { useState } from "react";

export type ProductFormValues = Omit<Product, "id" | "created_at" | "rating" | "review_count"> & { id?: number };

const PLACEHOLDER_IMAGE =
  "https://placehold.co/600x750?text=Product+Image";

export function ProductForm({ initial, onSubmit }: { initial?: Product; onSubmit: (p: ProductFormValues) => void }) {
  const brands = useApp((s) => s.brands);
  const [v, setV] = useState<ProductFormValues>({
    id: initial?.id,
    brand_id: initial?.brand_id ?? brands[0]?.id ?? 1,
    name: initial?.name ?? "",
    description: initial?.description ?? "",
    price: initial?.price ?? 0,
    stock_quantity: initial?.stock_quantity ?? 0,
    preorder_available: initial?.preorder_available ?? false,
    preorder_release_date: initial?.preorder_release_date ?? null,
    image_url: initial?.image_url ?? "",
    is_active: initial?.is_active ?? true,
  });
  const set = <K extends keyof ProductFormValues>(k: K, val: ProductFormValues[K]) => setV((p) => ({ ...p, [k]: val }));

  const handleImageUpload = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onloadend = () => {
      set("image_url", reader.result as string);
    };

    reader.readAsDataURL(file);
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(v);
      }}
      className="grid lg:grid-cols-3 gap-6 max-w-5xl"
    >
      <div className="lg:col-span-2 space-y-4">
        <div className="p-6 rounded-2xl bg-surface border border-border space-y-4">
          <Field label="Product name">
            <input
              required
              value={v.name}
              onChange={(e) => set("name", e.target.value)}
              className="input"
            />
          </Field>
          <Field label="Description">
            <textarea
              required
              rows={4}
              value={v.description}
              onChange={(e) => set("description", e.target.value)}
              className="input"
            />
          </Field>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Brand">
              <select
                value={v.brand_id}
                onChange={(e) => set("brand_id", Number(e.target.value))}
                className="input"
              >
                {brands.map((b) => (
                  <option key={b.id} value={b.id}>
                    {b.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Price (USD)">
              <input
                type="number"
                min={0}
                step="0.01"
                required
                value={v.price}
                onChange={(e) => set("price", Number(e.target.value))}
                className="input"
              />
            </Field>
            <Field label="Stock quantity">
              <input
                type="number"
                min={0}
                required
                value={v.stock_quantity}
                onChange={(e) => set("stock_quantity", Number(e.target.value))}
                className="input"
              />
            </Field>
            <Field label="Status">
              <select
                value={v.is_active ? "1" : "0"}
                onChange={(e) => set("is_active", e.target.value === "1")}
                className="input"
              >
                <option value="1">Active</option>
                <option value="0">Inactive</option>
              </select>
            </Field>
          </div>
        </div>

        <div className="p-6 rounded-2xl bg-surface border border-border space-y-4">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={v.preorder_available}
              onChange={(e) => set("preorder_available", e.target.checked)}
            />
            Available for preorder
          </label>
          {v.preorder_available && (
            <Field label="Release date">
              <input
                type="date"
                value={v.preorder_release_date ?? ""}
                onChange={(e) => set("preorder_release_date", e.target.value || null)}
                className="input"
              />
            </Field>
          )}
        </div>
      </div>

      <div className="space-y-4">
        <div className="p-6 rounded-2xl bg-surface border border-border">
          <div className="text-xs text-muted-foreground mb-2">Preview</div>
          <div className="aspect-[4/5] rounded-xl overflow-hidden border border-border bg-muted">
            {v.image_url ? (
              <img src={v.image_url} alt={v.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-sm text-muted-foreground">
                No image selected
              </div>
            )}
          </div>
        </div>
        <div className="p-6 rounded-2xl bg-surface border border-border">
          <div className="space-y-4">
            <div>
              <label
                htmlFor="product-image"
                className="
    flex flex-col
    items-center
    justify-center
    gap-3
    rounded-xl
    border-2
    border-dashed
    border-border
    p-8
    cursor-pointer
    hover:bg-background
  "
              >
                <Upload className="size-8 text-muted-foreground" />

                <div className="text-sm font-medium">Upload Product Image</div>

                <div className="text-xs text-muted-foreground">PNG, JPG, WEBP up to 5MB</div>
              </label>

              <input
                id="product-image"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>

            <Field label="Image URL">
              <input
                type="url"
                value={v.image_url.startsWith("data:") ? "" : v.image_url}
                onChange={(e) => set("image_url", e.target.value)}
                placeholder="https://example.com/product.jpg"
                className="input"
              />
            </Field>
          </div>
        </div>
        <button className="w-full py-3 rounded-lg bg-primary text-primary-foreground font-medium">
          {initial ? "Save changes" : "Create product"}
        </button>
      </div>

      <style>{`.input{width:100%;background:var(--background);border:1px solid var(--border);border-radius:.5rem;padding:.5rem .75rem;font-size:.875rem}`}</style>
    </form>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block"><span className="block text-xs text-muted-foreground mb-1">{label}</span>{children}</label>;
}
