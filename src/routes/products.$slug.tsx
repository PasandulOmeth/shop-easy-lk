import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { supabase } from "@/integrations/supabase/client";
import { addToCart } from "@/lib/cart";
import { effectivePrice, formatLKR } from "@/lib/format";
import { Heart, Minus, Plus, ShieldCheck, ShoppingCart, Star, Truck } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/products/$slug")({
  component: ProductDetail,
  notFoundComponent: () => (
    <div className="min-h-screen"><Navbar /><div className="mx-auto max-w-7xl px-4 py-24 text-center"><h1 className="text-2xl font-bold">Product not found</h1><Link to="/products" className="mt-4 inline-block text-primary hover:underline">Back to shop</Link></div><Footer /></div>
  ),
  errorComponent: ({ error }) => (
    <div className="min-h-screen"><Navbar /><div className="mx-auto max-w-7xl px-4 py-24 text-center"><h1 className="text-2xl font-bold">Something went wrong</h1><p className="mt-2 text-muted-foreground">{error.message}</p></div><Footer /></div>
  ),
});

function ProductDetail() {
  const { slug } = Route.useParams();
  const [qty, setQty] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);

  const { data: product, isLoading } = useQuery({
    queryKey: ["product", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*, categories(name,slug)")
        .eq("slug", slug)
        .maybeSingle();
      if (error) throw error;
      if (!data) throw notFound();
      return data;
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen"><Navbar />
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="aspect-square animate-pulse rounded-3xl bg-muted" />
          <div className="space-y-4"><div className="h-8 w-3/4 animate-pulse rounded bg-muted" /><div className="h-4 w-1/2 animate-pulse rounded bg-muted" /><div className="h-24 animate-pulse rounded bg-muted" /></div>
        </div>
      </div>
    );
  }
  if (!product) return null;

  const price = effectivePrice(Number(product.price), product.discount_price ? Number(product.discount_price) : null);
  const original = Number(product.price);
  const hasDiscount = price < original;
  const out = product.stock <= 0;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <nav className="mb-6 text-xs text-muted-foreground">
          <Link to="/" className="hover:underline">Home</Link> / <Link to="/products" className="hover:underline">Shop</Link>
          {product.categories && <> / <Link to="/products" search={{ category: product.categories.slug } as never} className="hover:underline">{product.categories.name}</Link></>}
        </nav>

        <div className="grid gap-10 lg:grid-cols-2">
          <div className="overflow-hidden rounded-3xl border bg-card">
            {product.image_url && <img src={product.image_url} alt={product.name} className="aspect-square w-full object-cover" />}
          </div>

          <div className="flex flex-col">
            <h1 className="text-3xl font-bold sm:text-4xl">{product.name}</h1>
            <div className="mt-2 flex items-center gap-3 text-sm">
              <span className="flex items-center gap-1 rounded-full bg-accent/40 px-2.5 py-1 font-medium">
                <Star className="h-4 w-4 fill-accent-foreground text-accent-foreground" /> {Number(product.rating).toFixed(1)}
              </span>
              <span className="text-muted-foreground">({product.rating_count} reviews)</span>
              {!out ? (
                <span className="rounded-full bg-success/15 px-2.5 py-1 text-xs font-semibold text-success">In stock · {product.stock} left</span>
              ) : (
                <span className="rounded-full bg-destructive/15 px-2.5 py-1 text-xs font-semibold text-destructive">Out of stock</span>
              )}
            </div>

            <div className="mt-6 flex items-end gap-3">
              <span className="text-4xl font-bold text-foreground">{formatLKR(price)}</span>
              {hasDiscount && (
                <>
                  <span className="text-lg text-muted-foreground line-through">{formatLKR(original)}</span>
                  <span className="rounded-full bg-destructive px-2.5 py-1 text-xs font-semibold text-destructive-foreground">
                    SAVE {formatLKR(original - price)}
                  </span>
                </>
              )}
            </div>

            <p className="mt-6 text-muted-foreground">{product.description}</p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <div className="inline-flex items-center rounded-full border bg-card">
                <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="flex h-11 w-11 items-center justify-center text-muted-foreground hover:text-foreground"><Minus className="h-4 w-4" /></button>
                <span className="w-10 text-center text-sm font-semibold">{qty}</span>
                <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))} className="flex h-11 w-11 items-center justify-center text-muted-foreground hover:text-foreground"><Plus className="h-4 w-4" /></button>
              </div>
              <button
                disabled={out}
                onClick={() => {
                  addToCart({ id: product.id, slug: product.slug, name: product.name, price, image_url: product.image_url, stock: product.stock }, qty);
                  toast.success(`${qty} × ${product.name} added to cart`);
                }}
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50 sm:flex-initial"
              >
                <ShoppingCart className="h-4 w-4" /> Add to cart
              </button>
              <button
                onClick={() => { setWishlisted((w) => !w); toast.success(wishlisted ? "Removed from wishlist" : "Saved to wishlist"); }}
                className={`flex h-11 w-11 items-center justify-center rounded-full border transition ${wishlisted ? "bg-destructive/10 text-destructive border-destructive/30" : "hover:bg-surface"}`}
                aria-label="Add to wishlist"
              >
                <Heart className={`h-5 w-5 ${wishlisted ? "fill-current" : ""}`} />
              </button>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 text-sm">
              <div className="flex items-center gap-3 rounded-xl border bg-card p-4">
                <Truck className="h-5 w-5 text-primary" />
                <div><div className="font-semibold">Free delivery</div><div className="text-xs text-muted-foreground">On orders over Rs. 10,000</div></div>
              </div>
              <div className="flex items-center gap-3 rounded-xl border bg-card p-4">
                <ShieldCheck className="h-5 w-5 text-primary" />
                <div><div className="font-semibold">Cash on delivery</div><div className="text-xs text-muted-foreground">Pay when you receive</div></div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews placeholder */}
        <section className="mt-16">
          <h2 className="text-2xl font-bold">Customer reviews</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              { n: "Anika", t: "Excellent quality, exactly as shown. Highly recommend." },
              { n: "Saman", t: "Fast delivery and great packaging. Very happy with the purchase." },
            ].map((r) => (
              <div key={r.n} className="rounded-2xl border bg-card p-5">
                <div className="text-accent">★★★★★</div>
                <p className="mt-2 text-sm">"{r.t}"</p>
                <div className="mt-2 text-xs font-semibold">{r.n}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </div>
  );
}
