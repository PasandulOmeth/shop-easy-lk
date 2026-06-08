import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { N as Navbar, F as Footer } from "./footer-kBKs7BdD.js";
import { P as ProductCard } from "./product-card-B-tqFk4k.js";
import { s as supabase } from "./client-Bfcdt1ZO.js";
import { Sparkles, ArrowRight, Truck, ShieldCheck, RefreshCw, HeadphonesIcon } from "lucide-react";
import "react";
import "./use-admin-D4NiQE4o.js";
import "./format-DDU4PA7l.js";
import "sonner";
import "@supabase/supabase-js";
function Home() {
  const {
    data: featured
  } = useQuery({
    queryKey: ["featured-products"],
    queryFn: async () => {
      const {
        data,
        error
      } = await supabase.from("products").select("id,slug,name,price,discount_price,image_url,stock,rating").eq("featured", true).limit(8);
      if (error) throw error;
      return data;
    }
  });
  const {
    data: categories
  } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const {
        data,
        error
      } = await supabase.from("categories").select("*").order("name");
      if (error) throw error;
      return data;
    }
  });
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsx(Navbar, {}),
    /* @__PURE__ */ jsxs("section", { className: "relative overflow-hidden", children: [
      /* @__PURE__ */ jsx("div", { className: "absolute inset-0 -z-10 bg-gradient-to-br from-primary-soft via-background to-accent/30" }),
      /* @__PURE__ */ jsxs("div", { className: "mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:py-24 lg:px-8", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col justify-center", children: [
          /* @__PURE__ */ jsxs("span", { className: "inline-flex w-fit items-center gap-2 rounded-full border bg-card px-3 py-1 text-xs font-medium text-foreground shadow-sm", children: [
            /* @__PURE__ */ jsx(Sparkles, { className: "h-3.5 w-3.5 text-primary" }),
            " New season, fresh arrivals"
          ] }),
          /* @__PURE__ */ jsxs("h1", { className: "mt-5 text-4xl font-bold leading-tight tracking-tight text-foreground sm:text-5xl lg:text-6xl", children: [
            "Everything you love, ",
            /* @__PURE__ */ jsx("span", { className: "text-primary", children: "delivered to your door" }),
            "."
          ] }),
          /* @__PURE__ */ jsx("p", { className: "mt-5 max-w-lg text-base text-muted-foreground sm:text-lg", children: "Sri Lanka's friendly online store for electronics, fashion, home essentials and more — with cash on delivery and island-wide shipping." }),
          /* @__PURE__ */ jsxs("div", { className: "mt-8 flex flex-wrap gap-3", children: [
            /* @__PURE__ */ jsxs(Link, { to: "/products", className: "inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground shadow-[var(--shadow-soft)] transition hover:scale-[1.02] hover:bg-primary/90", children: [
              "Shop now ",
              /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })
            ] }),
            /* @__PURE__ */ jsx(Link, { to: "/products", search: {
              category: "electronics"
            }, className: "inline-flex h-12 items-center rounded-full border bg-card px-6 text-sm font-semibold hover:bg-surface", children: "Explore Electronics" })
          ] }),
          /* @__PURE__ */ jsx("dl", { className: "mt-10 grid grid-cols-3 gap-4 max-w-md", children: [["10k+", "Happy customers"], ["500+", "Products"], ["4.8★", "Avg rating"]].map(([n, l]) => /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("dt", { className: "text-2xl font-bold text-foreground", children: n }),
            /* @__PURE__ */ jsx("dd", { className: "text-xs text-muted-foreground", children: l })
          ] }, l)) })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsx("div", { className: "aspect-[4/5] overflow-hidden rounded-3xl bg-card shadow-[var(--shadow-card)]", children: /* @__PURE__ */ jsx("img", { src: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=900", alt: "Featured shopping", className: "h-full w-full object-cover" }) }),
          /* @__PURE__ */ jsxs("div", { className: "absolute -bottom-6 -left-6 hidden rounded-2xl border bg-card p-4 shadow-[var(--shadow-card)] sm:block", children: [
            /* @__PURE__ */ jsx("div", { className: "text-xs text-muted-foreground", children: "Limited time" }),
            /* @__PURE__ */ jsx("div", { className: "text-lg font-bold text-primary", children: "Up to 30% OFF" })
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "border-y bg-surface", children: /* @__PURE__ */ jsx("div", { className: "mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-8 sm:px-6 md:grid-cols-4 lg:px-8", children: [[Truck, "Island-wide delivery", "1–3 business days"], [ShieldCheck, "Secure payments", "Cash on delivery"], [RefreshCw, "Easy returns", "7-day return policy"], [HeadphonesIcon, "Friendly support", "Mon–Sat, 9am–7pm"]].map(([Icon, t, s]) => /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
      /* @__PURE__ */ jsx("span", { className: "flex h-11 w-11 items-center justify-center rounded-xl bg-primary-soft text-primary", children: /* @__PURE__ */ jsx(Icon, { className: "h-5 w-5" }) }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("div", { className: "text-sm font-semibold", children: t }),
        /* @__PURE__ */ jsx("div", { className: "text-xs text-muted-foreground", children: s })
      ] })
    ] }, t)) }) }),
    /* @__PURE__ */ jsxs("section", { className: "mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "mb-8 flex items-end justify-between", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { className: "text-2xl font-bold sm:text-3xl", children: "Shop by category" }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Browse our most loved collections" })
        ] }),
        /* @__PURE__ */ jsx(Link, { to: "/products", className: "text-sm font-medium text-primary hover:underline", children: "View all" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6", children: categories?.map((c) => /* @__PURE__ */ jsxs(Link, { to: "/products", search: {
        category: c.slug
      }, className: "group flex flex-col items-center gap-3 rounded-2xl border bg-card p-4 transition hover:-translate-y-1 hover:shadow-[var(--shadow-card)]", children: [
        /* @__PURE__ */ jsx("div", { className: "aspect-square w-full overflow-hidden rounded-xl bg-muted", children: c.image_url && /* @__PURE__ */ jsx("img", { src: c.image_url, alt: c.name, className: "h-full w-full object-cover transition group-hover:scale-105" }) }),
        /* @__PURE__ */ jsx("span", { className: "text-sm font-medium", children: c.name })
      ] }, c.id)) })
    ] }),
    /* @__PURE__ */ jsxs("section", { className: "mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "mb-8 flex items-end justify-between", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h2", { className: "text-2xl font-bold sm:text-3xl", children: "Featured products" }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Hand-picked favourites for you" })
        ] }),
        /* @__PURE__ */ jsx(Link, { to: "/products", className: "text-sm font-medium text-primary hover:underline", children: "See more" })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4", children: featured?.map((p) => /* @__PURE__ */ jsx(ProductCard, { product: p }, p.id)) })
    ] }),
    /* @__PURE__ */ jsx("section", { className: "mx-auto max-w-7xl px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsx("div", { className: "overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-success p-10 text-primary-foreground sm:p-14", children: /* @__PURE__ */ jsxs("div", { className: "max-w-xl", children: [
      /* @__PURE__ */ jsx("h3", { className: "text-3xl font-bold sm:text-4xl", children: "Free delivery on orders over Rs. 10,000" }),
      /* @__PURE__ */ jsx("p", { className: "mt-3 text-primary-foreground/90", children: "Order today and enjoy fast, free island-wide shipping. Limited time offer." }),
      /* @__PURE__ */ jsxs(Link, { to: "/products", className: "mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-background px-6 text-sm font-semibold text-foreground hover:bg-background/90", children: [
        "Start shopping ",
        /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })
      ] })
    ] }) }) }),
    /* @__PURE__ */ jsxs("section", { className: "mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsx("h2", { className: "mb-10 text-center text-2xl font-bold sm:text-3xl", children: "Loved by shoppers across Sri Lanka" }),
      /* @__PURE__ */ jsx("div", { className: "grid gap-6 md:grid-cols-3", children: [{
        n: "Nimali P.",
        c: "Colombo",
        t: "Super fast delivery and the product quality was even better than expected. Will definitely shop here again!"
      }, {
        n: "Rashid A.",
        c: "Kandy",
        t: "Easy to order, COD worked perfectly. Customer service replied within minutes."
      }, {
        n: "Tharushi S.",
        c: "Galle",
        t: "My go-to store for fashion and home essentials. Prices are unbeatable."
      }].map((r) => /* @__PURE__ */ jsxs("figure", { className: "rounded-2xl border bg-card p-6 shadow-[var(--shadow-soft)]", children: [
        /* @__PURE__ */ jsx("div", { className: "mb-3 text-accent", children: "★★★★★" }),
        /* @__PURE__ */ jsxs("blockquote", { className: "text-sm text-foreground/90", children: [
          '"',
          r.t,
          '"'
        ] }),
        /* @__PURE__ */ jsxs("figcaption", { className: "mt-4 text-sm font-semibold", children: [
          r.n,
          " ",
          /* @__PURE__ */ jsxs("span", { className: "font-normal text-muted-foreground", children: [
            "· ",
            r.c
          ] })
        ] })
      ] }, r.n)) })
    ] }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
export {
  Home as component
};
