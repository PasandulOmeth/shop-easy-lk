import { Link } from "@tanstack/react-router";
import { effectivePrice, formatLKR } from "@/lib/format";
import { addToCart } from "@/lib/cart";
import { ShoppingCart, Star } from "lucide-react";
import { toast } from "sonner";

type Product = {
  id: string;
  slug: string;
  name: string;
  price: number | string;
  discount_price?: number | string | null;
  image_url: string | null;
  stock: number;
  rating: number | string;
};

export function ProductCard({ product }: { product: Product }) {
  const price = effectivePrice(product.price, product.discount_price);
  const original = typeof product.price === "string" ? parseFloat(product.price) : product.price;
  const hasDiscount = price < original;
  const out = product.stock <= 0;

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border bg-card transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-card)]">
      <Link
        to="/products/$slug"
        params={{ slug: product.slug }}
        className="relative block aspect-square overflow-hidden bg-muted"
      >
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">No image</div>
        )}
        {hasDiscount && (
          <span className="absolute left-3 top-3 rounded-full bg-destructive px-2.5 py-1 text-xs font-semibold text-destructive-foreground shadow">
            -{Math.round(((original - price) / original) * 100)}%
          </span>
        )}
        {out && (
          <span className="absolute right-3 top-3 rounded-full bg-foreground/80 px-2.5 py-1 text-xs font-semibold text-background">
            Out of stock
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex-1">
          <Link
            to="/products/$slug"
            params={{ slug: product.slug }}
            className="line-clamp-2 text-sm font-medium leading-snug text-foreground hover:text-primary"
          >
            {product.name}
          </Link>
          <div className="mt-1.5 flex items-center gap-1 text-xs text-muted-foreground">
            <Star className="h-3.5 w-3.5 fill-accent text-accent" />
            <span>{Number(product.rating).toFixed(1)}</span>
          </div>
        </div>

        <div className="flex items-end justify-between gap-2">
          <div className="flex flex-col">
            <span className="text-lg font-bold text-foreground">{formatLKR(price)}</span>
            {hasDiscount && (
              <span className="text-xs text-muted-foreground line-through">{formatLKR(original)}</span>
            )}
          </div>
          <button
            type="button"
            disabled={out}
            onClick={(e) => {
              e.preventDefault();
              addToCart(
                {
                  id: product.id,
                  slug: product.slug,
                  name: product.name,
                  price,
                  image_url: product.image_url,
                  stock: product.stock,
                },
                1
              );
              toast.success("Added to cart");
            }}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground transition-all hover:scale-105 hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Add to cart"
          >
            <ShoppingCart className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
