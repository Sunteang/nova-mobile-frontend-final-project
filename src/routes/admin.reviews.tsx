import { createFileRoute } from "@tanstack/react-router";
import { useApp, formatDate } from "@/lib/store";
import { StarRating } from "@/components/ProductCard";

export const Route = createFileRoute("/admin/reviews")({
  component: AdminReviews,
});

function AdminReviews() {
  const reviews = useApp((s) => s.reviews);
  const products = useApp((s) => s.products);
  const users = useApp((s) => s.users);

  return (
    <div className="p-8 space-y-6">
      <header>
        <h1 className="text-3xl font-display font-bold">Reviews</h1>
        <p className="text-muted-foreground text-sm mt-1">{reviews.length} customer reviews</p>
      </header>
      <div className="space-y-3">
        {reviews.map((r) => {
          const p = products.find((x) => x.id === r.product_id);
          const u = users.find((x) => x.id === r.user_id);
          return (
            <div key={r.id} className="p-5 rounded-2xl bg-surface border border-border">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">{p?.name}</div>
                  <div className="text-xs text-muted-foreground">{u?.full_name} · {formatDate(r.created_at)}</div>
                </div>
                <StarRating value={r.rating} />
              </div>
              <p className="mt-3 text-sm text-muted-foreground">{r.review_text}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
