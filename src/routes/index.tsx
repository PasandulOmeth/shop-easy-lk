import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ProductCard } from "@/components/product-card";
import { supabase } from "@/integrations/supabase/client";
import { ArrowRight, Truck, ShieldCheck, RefreshCw, HeadphonesIcon, Sparkles } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ShopEase — Shop online in Sri Lanka" },
      { name: "description", content: "Discover trending electronics, fashion, home and beauty products. Cash on delivery & fast shipping across Sri Lanka." },
    ],
  }),
  component: Home,
});

function Home() {
  const { data: featured } = useQuery({
    queryKey: ["featured-products"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("products")
        .select("id,slug,name,price,discount_price,image_url,stock,rating")
        .eq("featured", true)
        .limit(8);
      if (error) throw error;
      return data;
    },
  });

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const { data, error } = await supabase.from("categories").select("*").order("name");
      if (error) throw error;
      return data;
    },
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary-soft via-background to-accent/30" />
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24 lg:px-8">
          <div className="flex flex-col justify-center">
            <span className="inline-flex w-fit items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-medium text-foreground shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-primary" /> New season, fresh arrivals
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              Everything you love, <span className="text-primary">delivered to your door</span>.
            </h1>
            <p className="mt-5 max-w-lg text-base text-muted-foreground sm:text-lg">
              Sri Lanka's friendly online store for electronics, fashion, home essentials and more — with cash on delivery and island-wide shipping.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products" className="inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-soft)] transition hover:scale-[1.02] hover:bg-primary/90">
                Shop now <ArrowRight className="h-4 w-4" />
              </Link>
              <Link to="/products" search={{ category: "electronics" } as never} className="inline-flex h-12 items-center rounded-full border bg-card px-6 text-sm font-semibold hover:bg-surface">
                Explore Electronics
              </Link>
            </div>
            <dl className="mt-10 grid grid-cols-3 gap-4 max-w-md">
              {[
                ["10k+", "Happy customers"],
                ["500+", "Products"],
                ["4.8★", "Avg rating"],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="text-2xl font-bold text-foreground">{n}</dt>
                  <dd className="text-xs text-muted-foreground">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-card shadow-[var(--shadow-card)]">
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900"
                alt="Featured shopping"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border bg-card p-4 shadow-[var(--shadow-card)] sm:block">
              <div className="text-xs text-muted-foreground">Limited time</div>
              <div className="text-lg font-bold text-primary">Up to 30% OFF</div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section className="border-y bg-surface">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8">
          {[
            [Truck, "Island-wide delivery", "1–3 business days"],
            [ShieldCheck, "Secure payments", "Cash on delivery"],
            [RefreshCw, "Easy returns", "7-day return policy"],
            [HeadphonesIcon, "Friendly support", "Mon–Sat, 9am–7pm"],
          ].map(([Icon, t, s]) => (
            <div key={t as string} className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <div className="text-sm font-semibold">{t as string}</div>
                <div className="text-xs text-muted-foreground">{s as string}</div>
              </div>
            </div>
          ))}
              <div>
                <div className="text-sm font-semibold">{t as string}</div>
                <div className="text-xs text-muted-foreground">{s as string}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Shop by category</h2>
            <p className="mt-1 text-sm text-muted-foreground">Browse our most loved collections</p>
          </div>
          <Link to="/products" className="text-sm font-medium text-primary hover:underline">View all</Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories?.map((c) => (
            <Link
              key={c.id}
              to="/products"
              search={{ category: c.slug } as never}
              className="group flex flex-col items-center gap-3 rounded-2xl border bg-card p-4 transition hover:-translate-y-1 hover:shadow-[var(--shadow-card)]"
            >
              <div className="aspect-square w-full overflow-hidden rounded-xl bg-muted">
                {c.image_url && <img src={c.image_url} alt={c.name} className="h-full w-full object-cover transition group-hover:scale-105" />}
              </div>
              <span className="text-sm font-medium">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold sm:text-3xl">Featured products</h2>
            <p className="mt-1 text-sm text-muted-foreground">Hand-picked favourites for you</p>
          </div>
          <Link to="/products" className="text-sm font-medium text-primary hover:underline">See more</Link>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {featured?.map((p) => <ProductCard key={p.id} product={p as never} />)}
        </div>
      </section>

      {/* Promo */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-success p-10 text-primary-foreground sm:p-14">
          <div className="max-w-xl">
            <h3 className="text-3xl font-bold sm:text-4xl">Free delivery on orders over Rs. 10,000</h3>
            <p className="mt-3 text-primary-foreground/90">Order today and enjoy fast, free island-wide shipping. Limited time offer.</p>
            <Link to="/products" className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-background px-6 text-sm font-semibold text-foreground hover:bg-background/90">
              Start shopping <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h2 className="mb-10 text-center text-2xl font-bold sm:text-3xl">Loved by shoppers across Sri Lanka</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {[
            { n: "Nimali P.", c: "Colombo", t: "Super fast delivery and the product quality was even better than expected. Will definitely shop here again!" },
            { n: "Rashid A.", c: "Kandy", t: "Easy to order, COD worked perfectly. Customer service replied within minutes." },
            { n: "Tharushi S.", c: "Galle", t: "My go-to store for fashion and home essentials. Prices are unbeatable." },
          ].map((r) => (
            <figure key={r.n} className="rounded-2xl border bg-card p-6 shadow-[var(--shadow-soft)]">
              <div className="mb-3 text-accent">★★★★★</div>
              <blockquote className="text-sm text-foreground/90">"{r.t}"</blockquote>
              <figcaption className="mt-4 text-sm font-semibold">{r.n} <span className="font-normal text-muted-foreground">· {r.c}</span></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
}
