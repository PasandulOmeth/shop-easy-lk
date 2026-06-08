import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { N as Navbar, F as Footer } from "./footer-kBKs7BdD.js";
import { P as ProductCard } from "./product-card-B-tqFk4k.js";
import { s as supabase } from "./client-Bfcdt1ZO.js";
import { useMemo } from "react";
import { R as Route } from "./router-BNPD66Lj.js";
import "lucide-react";
import "./use-admin-D4NiQE4o.js";
import "./format-DDU4PA7l.js";
import "sonner";
import "@supabase/supabase-js";
function ProductsPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const {
    data: categories
  } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => (await supabase.from("categories").select("*").order("name")).data ?? []
  });
  const {
    data: products,
    isLoading
  } = useQuery({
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
        case "price-asc":
          query = query.order("price", {
            ascending: true
          });
          break;
        case "price-desc":
          query = query.order("price", {
            ascending: false
          });
          break;
        case "rating":
          query = query.order("rating", {
            ascending: false
          });
          break;
        default:
          query = query.order("created_at", {
            ascending: false
          });
      }
      const {
        data,
        error
      } = await query;
      if (error) throw error;
      return data;
    }
  });
  const setSearch = (patch) => navigate({
    search: (prev) => ({
      ...prev,
      ...patch
    })
  });
  const title = useMemo(() => {
    if (search.q) return `Results for "${search.q}"`;
    if (search.category) return categories?.find((c) => c.slug === search.category)?.name ?? "Shop";
    return "All products";
  }, [search, categories]);
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsx(Navbar, {}),
    /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "mb-6 flex flex-wrap items-end justify-between gap-4", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsxs("nav", { className: "text-xs text-muted-foreground", children: [
            /* @__PURE__ */ jsx(Link, { to: "/", className: "hover:underline", children: "Home" }),
            " / Shop"
          ] }),
          /* @__PURE__ */ jsx("h1", { className: "mt-1 text-3xl font-bold", children: title }),
          /* @__PURE__ */ jsxs("p", { className: "text-sm text-muted-foreground", children: [
            products?.length ?? 0,
            " products"
          ] })
        ] }),
        /* @__PURE__ */ jsxs("select", { value: search.sort ?? "latest", onChange: (e) => setSearch({
          sort: e.target.value === "latest" ? void 0 : e.target.value
        }), className: "h-10 rounded-full border bg-card px-4 text-sm outline-none focus:border-primary", children: [
          /* @__PURE__ */ jsx("option", { value: "latest", children: "Latest" }),
          /* @__PURE__ */ jsx("option", { value: "price-asc", children: "Price: Low to high" }),
          /* @__PURE__ */ jsx("option", { value: "price-desc", children: "Price: High to low" }),
          /* @__PURE__ */ jsx("option", { value: "rating", children: "Top rated" })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid gap-8 lg:grid-cols-[240px_1fr]", children: [
        /* @__PURE__ */ jsxs("aside", { className: "space-y-6", children: [
          /* @__PURE__ */ jsxs("div", { className: "rounded-2xl border bg-card p-5", children: [
            /* @__PURE__ */ jsx("h3", { className: "mb-3 text-sm font-semibold", children: "Categories" }),
            /* @__PURE__ */ jsxs("ul", { className: "space-y-1.5 text-sm", children: [
              /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("button", { onClick: () => setSearch({
                category: void 0
              }), className: `w-full rounded-lg px-2 py-1.5 text-left hover:bg-surface ${!search.category ? "bg-primary-soft font-medium text-primary" : ""}`, children: "All" }) }),
              categories?.map((c) => /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("button", { onClick: () => setSearch({
                category: c.slug
              }), className: `w-full rounded-lg px-2 py-1.5 text-left hover:bg-surface ${search.category === c.slug ? "bg-primary-soft font-medium text-primary" : ""}`, children: c.name }) }, c.id))
            ] })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "rounded-2xl border bg-card p-5", children: [
            /* @__PURE__ */ jsx("h3", { className: "mb-3 text-sm font-semibold", children: "Price (LKR)" }),
            /* @__PURE__ */ jsxs("div", { className: "flex gap-2", children: [
              /* @__PURE__ */ jsx("input", { type: "number", placeholder: "Min", defaultValue: search.min ?? "", onBlur: (e) => setSearch({
                min: e.target.value ? Number(e.target.value) : void 0
              }), className: "w-full rounded-lg border bg-background px-3 py-1.5 text-sm outline-none focus:border-primary" }),
              /* @__PURE__ */ jsx("input", { type: "number", placeholder: "Max", defaultValue: search.max ?? "", onBlur: (e) => setSearch({
                max: e.target.value ? Number(e.target.value) : void 0
              }), className: "w-full rounded-lg border bg-background px-3 py-1.5 text-sm outline-none focus:border-primary" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { children: isLoading ? /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 gap-4 sm:grid-cols-3", children: Array.from({
          length: 6
        }).map((_, i) => /* @__PURE__ */ jsx("div", { className: "aspect-[3/4] animate-pulse rounded-2xl bg-muted" }, i)) }) : products?.length === 0 ? /* @__PURE__ */ jsx("div", { className: "rounded-2xl border bg-card p-16 text-center text-muted-foreground", children: "No products match your filters." }) : /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4", children: products?.map((p) => /* @__PURE__ */ jsx(ProductCard, { product: p }, p.id)) }) })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
export {
  ProductsPage as component
};
