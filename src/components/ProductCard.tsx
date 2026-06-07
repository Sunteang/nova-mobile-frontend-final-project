import { Link } from "@tanstack/react-router";
import type { Product } from "@/lib/types";
import { formatPrice } from "@/lib/store";
import { Star } from "lucide-react";

export function ProductCard({ product }: { readonly product: Product }) {
  return (
    <Link to="/products/$id" params={{ id: String(product.id) }} className="group block">
      <div className="relative">
        <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover transition-transform group-hover:scale-[1.02]"
          />
        </div>

        {product.preorder_available && (
          <span className="absolute top-3 left-3 bg-accent text-accent-foreground text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full">
            Preorder
          </span>
        )}

        {!product.preorder_available && product.stock_quantity === 0 && (
          <span className="absolute top-3 left-3 bg-destructive text-destructive-foreground text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full">
            Sold out
          </span>
        )}
      </div>

      <div className="mt-3 space-y-1">
        <h3 className="font-medium group-hover:text-primary transition">{product.name}</h3>

        <div className="flex items-center justify-between">
          <div className="font-display font-semibold">{formatPrice(product.price)}</div>

          {!!product.rating && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Star className="size-3 fill-warning text-warning" />
              {product.rating}
              <span>({product.review_count})</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}

export function StarRating({
  value,
  size = 14,
}: {
  readonly value: number;
  readonly size?: number;
}) {
  return (
    <div className="inline-flex">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          style={{ width: size, height: size }}
          className={
            i <= Math.round(value) ? "fill-warning text-warning" : "text-muted-foreground/40"
          }
        />
      ))}
    </div>
  );
}
