import { createFileRoute, Link } from "@tanstack/react-router";
import { useApp, formatDate } from "@/lib/store";
import { StarRating } from "@/components/ProductCard";

export const Route = createFileRoute("/account/reviews")({
  component: MyReviews,
});

function MyReviews() {
  const user = useApp((s) => s.currentUser)!;
  const reviews = useApp((s) => s.reviews).filter((r) => r.user_id === user.id);
  const products = useApp((s) => s.products);

  if (reviews.length === 0) return <div className="p-10 text-center text-muted-foreground">You haven't written any reviews yet.</div>;

  return (
    <div className="space-y-4">
      <h2 className="font-display text-xl font-semibold">My reviews</h2>
      {reviews.map((r) => {
        const p = products.find((x) => x.id === r.product_id);
        return (
          <div key={r.id} className="p-5 rounded-xl bg-surface border border-border">
            <div className="flex items-center justify-between">
              <Link to="/products/$id" params={{ id: String(p?.id) }} className="font-semibold hover:text-primary">{p?.name}</Link>
              <span className="text-xs text-muted-foreground">{formatDate(r.created_at)}</span>
            </div>
            <StarRating value={r.rating} />
            <p className="mt-2 text-sm text-muted-foreground">{r.review_text}</p>
          </div>
        );
      })}
    </div>
  );
}
