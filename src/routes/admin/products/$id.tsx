import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useApp } from "@/lib/store";
import { ProductForm } from "@/components/admin/ProductForm";

export const Route = createFileRoute("/admin/products/$id")({
  component: EditProduct,
});

function EditProduct() {
  const { id } = Route.useParams();
  const navigate = useNavigate();
  const product = useApp((s) => s.products.find((p) => p.id === Number(id)));
  const upsertProduct = useApp((s) => s.upsertProduct);
  if (!product) return <div className="p-10">Product not found.</div>;
  return (
    <div className="p-8">
      <h1 className="text-3xl font-display font-bold mb-6">Edit product</h1>
      <ProductForm initial={product} onSubmit={(p) => { upsertProduct(p); navigate({ to: "/admin/products" }); }} />
    </div>
  );
}
