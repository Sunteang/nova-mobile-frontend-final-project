import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useApp } from "@/lib/store";
import { ProductForm } from "@/components/admin/ProductForm";

export const Route = createFileRoute("/admin/products/new")({
  component: NewProduct,
});

function NewProduct() {
  const navigate = useNavigate();
  const upsertProduct = useApp((s) => s.upsertProduct);
  return (
    <div className="p-8">
      <h1 className="text-3xl font-display font-bold mb-6">New product</h1>
      <ProductForm onSubmit={(p) => { upsertProduct(p); navigate({ to: "/admin/products" }); }} />
    </div>
  );
}
