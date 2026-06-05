import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ProductCard } from "@/components/product-card";
import { supabase } from "@/integrations/supabase/client";
import { useMemo } from "react";

type Search = { q?: string; category?: string; sort?: string; min?: number; max?: number };

export const Route = createFileRoute("/products")({
  validateSearch: (s: Record<string, unknown>): Search => ({
    q: typeof s.q === "string" ? s.q : undefined,
    category: typeof s.category === "string" ? s.category : undefined,
    sort: typeof s.sort === "string" ? s.sort : undefined,
    min: s.min != null ? Number(s.min) : undefined,
    max: s.max != null ? Number(s.max) : undefined,
  }),
  head: () => ({ meta: [{ title: "All products — ShopEase" }, { name: "description", content: "Browse all products available on ShopEase Sri Lanka." }] }),
  component: ProductsPage,
});

function ProductsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => (await supabase.from("categories").select("*").order("name")).data ?? [],
  });

  const { data: products, isLoading } = useQuery({
    queryKey: ["products", search],
    queryFn: async () => {
      let query = supabase.from("products").select("id,slug,name,price,discount_price,image_url,stock,rating,category_id");
      if (search.q) query = query.ilike("name", `%${search.q}%`);
      if (search.category) {
        const cat = (await supabase.from("categories").select("id").eq("slug", search.category).maybeSingle()).data;
        if (cat) query = query.eq("category_id", cat.id);
      }
      if (search.min != null) query = query.gte("price", search.min);
      if (search.max != null) query = query.lte("price", search.max);

      switch (search.sort) {
        case "price-asc": query = query.order("price", { ascending: true }); break;
        case "price-desc": query = query.order("price", { ascending: false }); break;
        case "rating": query = query.order("rating", { ascending: false }); break;
        default: query = query.order("created_at", { ascending: false });
      }
      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
  });

  const setSearch = (patch: Partial<Search>) =>
    navigate({ search: (prev) => ({ ...prev, ...patch }) as never });

  const title = useMemo(() => {
    if (search.q) return `Results for "${search.q}"`;
    if (search.category) return categories?.find((c) => c.slug === search.category)?.name ?? "Shop";
    return "All products";
  }, [search, categories]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <nav className="text-xs text-muted-foreground"><Link to="/" className="hover:underline">Home</Link> / Shop</nav>
            <h1 className="mt-1 text-3xl font-bold">{title}</h1>
            <p className="text-sm text-muted-foreground">{products?.length ?? 0} products</p>
          </div>
          <select
            value={search.sort ?? "latest"}
            onChange={(e) => setSearch({ sort: e.target.value === "latest" ? undefined : e.target.value })}
            className="h-10 rounded-full border bg-card px-4 text-sm outline-none focus:border-primary"
          >
            <option value="latest">Latest</option>
            <option value="price-asc">Price: Low to high</option>
            <option value="price-desc">Price: High to low</option>
            <option value="rating">Top rated</option>
          </select>
        </div>

        <div className="grid gap-8 lg:grid-cols-[240px_1fr]">
          <aside className="space-y-6">
            <div className="rounded-2xl border bg-card p-5">
              <h3 className="mb-3 text-sm font-semibold">Categories</h3>
              <ul className="space-y-1.5 text-sm">
                <li>
                  <button onClick={() => setSearch({ category: undefined })} className={`w-full rounded-lg px-2 py-1.5 text-left hover:bg-surface ${!search.category ? "bg-primary-soft font-medium text-primary" : ""}`}>All</button>
                </li>
                {categories?.map((c) => (
                  <li key={c.id}>
                    <button onClick={() => setSearch({ category: c.slug })} className={`w-full rounded-lg px-2 py-1.5 text-left hover:bg-surface ${search.category === c.slug ? "bg-primary-soft font-medium text-primary" : ""}`}>
                      {c.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border bg-card p-5">
              <h3 className="mb-3 text-sm font-semibold">Price (LKR)</h3>
              <div className="flex gap-2">
                <input type="number" placeholder="Min" defaultValue={search.min ?? ""} onBlur={(e) => setSearch({ min: e.target.value ? Number(e.target.value) : undefined })} className="w-full rounded-lg border bg-background px-3 py-1.5 text-sm outline-none focus:border-primary" />
                <input type="number" placeholder="Max" defaultValue={search.max ?? ""} onBlur={(e) => setSearch({ max: e.target.value ? Number(e.target.value) : undefined })} className="w-full rounded-lg border bg-background px-3 py-1.5 text-sm outline-none focus:border-primary" />
              </div>
            </div>
          </aside>

          <div>
            {isLoading ? (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="aspect-[3/4] animate-pulse rounded-2xl bg-muted" />
                ))}
              </div>
            ) : products?.length === 0 ? (
              <div className="rounded-2xl border bg-card p-16 text-center text-muted-foreground">
                No products match your filters.
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {products?.map((p) => <ProductCard key={p.id} product={p as never} />)}
              </div>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
