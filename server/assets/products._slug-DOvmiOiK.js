import { jsxs, jsx, Fragment } from "react/jsx-runtime";
import { notFound, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { N as Navbar, d as addToCart, F as Footer } from "./footer-kBKs7BdD.js";
import { s as supabase } from "./client-Bfcdt1ZO.js";
import { e as effectivePrice, f as formatLKR } from "./format-DDU4PA7l.js";
import { Star, Minus, Plus, ShoppingCart, Heart, Truck, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { b as Route } from "./router-BNPD66Lj.js";
import "./use-admin-D4NiQE4o.js";
import "@supabase/supabase-js";
function ProductDetail() {
  const {
    slug
  } = Route.useParams();
  const [qty, setQty] = useState(1);
  const [wishlisted, setWishlisted] = useState(false);
  const {
    data: product,
    isLoading
  } = useQuery({
    queryKey: ["product", slug],
    queryFn: async () => {
      const {
        data,
        error
      } = await supabase.from("products").select("*, categories(name,slug)").eq("slug", slug).maybeSingle();
      if (error) throw error;
      if (!data) throw notFound();
      return data;
    }
  });
  if (isLoading) {
    return /* @__PURE__ */ jsxs("div", { className: "min-h-screen", children: [
      /* @__PURE__ */ jsx(Navbar, {}),
      /* @__PURE__ */ jsxs("div", { className: "mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:px-8", children: [
        /* @__PURE__ */ jsx("div", { className: "aspect-square animate-pulse rounded-3xl bg-muted" }),
        /* @__PURE__ */ jsxs("div", { className: "space-y-4", children: [
          /* @__PURE__ */ jsx("div", { className: "h-8 w-3/4 animate-pulse rounded bg-muted" }),
          /* @__PURE__ */ jsx("div", { className: "h-4 w-1/2 animate-pulse rounded bg-muted" }),
          /* @__PURE__ */ jsx("div", { className: "h-24 animate-pulse rounded bg-muted" })
        ] })
      ] })
    ] });
  }
  if (!product) return null;
  const price = effectivePrice(Number(product.price), product.discount_price ? Number(product.discount_price) : null);
  const original = Number(product.price);
  const hasDiscount = price < original;
  const out = product.stock <= 0;
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsx(Navbar, {}),
    /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxs("nav", { className: "mb-6 text-xs text-muted-foreground", children: [
        /* @__PURE__ */ jsx(Link, { to: "/", className: "hover:underline", children: "Home" }),
        " / ",
        /* @__PURE__ */ jsx(Link, { to: "/products", className: "hover:underline", children: "Shop" }),
        product.categories && /* @__PURE__ */ jsxs(Fragment, { children: [
          " / ",
          /* @__PURE__ */ jsx(Link, { to: "/products", search: {
            category: product.categories.slug
          }, className: "hover:underline", children: product.categories.name })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "grid gap-10 lg:grid-cols-2", children: [
        /* @__PURE__ */ jsx("div", { className: "overflow-hidden rounded-3xl border bg-card", children: product.image_url && /* @__PURE__ */ jsx("img", { src: product.image_url, alt: product.name, className: "aspect-square w-full object-cover" }) }),
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col", children: [
          /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold sm:text-4xl", children: product.name }),
          /* @__PURE__ */ jsxs("div", { className: "mt-2 flex items-center gap-3 text-sm", children: [
            /* @__PURE__ */ jsxs("span", { className: "flex items-center gap-1 rounded-full bg-accent/40 px-2.5 py-1 font-medium", children: [
              /* @__PURE__ */ jsx(Star, { className: "h-4 w-4 fill-accent-foreground text-accent-foreground" }),
              " ",
              Number(product.rating).toFixed(1)
            ] }),
            /* @__PURE__ */ jsxs("span", { className: "text-muted-foreground", children: [
              "(",
              product.rating_count,
              " reviews)"
            ] }),
            !out ? /* @__PURE__ */ jsxs("span", { className: "rounded-full bg-success/15 px-2.5 py-1 text-xs font-semibold text-success", children: [
              "In stock · ",
              product.stock,
              " left"
            ] }) : /* @__PURE__ */ jsx("span", { className: "rounded-full bg-destructive/15 px-2.5 py-1 text-xs font-semibold text-destructive", children: "Out of stock" })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mt-6 flex items-end gap-3", children: [
            /* @__PURE__ */ jsx("span", { className: "text-4xl font-bold text-foreground", children: formatLKR(price) }),
            hasDiscount && /* @__PURE__ */ jsxs(Fragment, { children: [
              /* @__PURE__ */ jsx("span", { className: "text-lg text-muted-foreground line-through", children: formatLKR(original) }),
              /* @__PURE__ */ jsxs("span", { className: "rounded-full bg-destructive px-2.5 py-1 text-xs font-semibold text-destructive-foreground", children: [
                "SAVE ",
                formatLKR(original - price)
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsx("p", { className: "mt-6 text-muted-foreground", children: product.description }),
          /* @__PURE__ */ jsxs("div", { className: "mt-8 flex flex-wrap items-center gap-4", children: [
            /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center rounded-full border bg-card", children: [
              /* @__PURE__ */ jsx("button", { onClick: () => setQty((q) => Math.max(1, q - 1)), className: "flex h-11 w-11 items-center justify-center text-muted-foreground hover:text-foreground", children: /* @__PURE__ */ jsx(Minus, { className: "h-4 w-4" }) }),
              /* @__PURE__ */ jsx("span", { className: "w-10 text-center text-sm font-semibold", children: qty }),
              /* @__PURE__ */ jsx("button", { onClick: () => setQty((q) => Math.min(product.stock, q + 1)), className: "flex h-11 w-11 items-center justify-center text-muted-foreground hover:text-foreground", children: /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" }) })
            ] }),
            /* @__PURE__ */ jsxs("button", { disabled: out, onClick: () => {
              addToCart({
                id: product.id,
                slug: product.slug,
                name: product.name,
                price,
                image_url: product.image_url,
                stock: product.stock
              }, qty);
              toast.success(`${qty} × ${product.name} added to cart`);
            }, className: "inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition hover:bg-primary/90 disabled:opacity-50 sm:flex-initial", children: [
              /* @__PURE__ */ jsx(ShoppingCart, { className: "h-4 w-4" }),
              " Add to cart"
            ] }),
            /* @__PURE__ */ jsx("button", { onClick: () => {
              setWishlisted((w) => !w);
              toast.success(wishlisted ? "Removed from wishlist" : "Saved to wishlist");
            }, className: `flex h-11 w-11 items-center justify-center rounded-full border transition ${wishlisted ? "bg-destructive/10 text-destructive border-destructive/30" : "hover:bg-surface"}`, "aria-label": "Add to wishlist", children: /* @__PURE__ */ jsx(Heart, { className: `h-5 w-5 ${wishlisted ? "fill-current" : ""}` }) })
          ] }),
          /* @__PURE__ */ jsxs("div", { className: "mt-10 grid grid-cols-2 gap-3 text-sm", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 rounded-xl border bg-card p-4", children: [
              /* @__PURE__ */ jsx(Truck, { className: "h-5 w-5 text-primary" }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("div", { className: "font-semibold", children: "Free delivery" }),
                /* @__PURE__ */ jsx("div", { className: "text-xs text-muted-foreground", children: "On orders over Rs. 10,000" })
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3 rounded-xl border bg-card p-4", children: [
              /* @__PURE__ */ jsx(ShieldCheck, { className: "h-5 w-5 text-primary" }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("div", { className: "font-semibold", children: "Cash on delivery" }),
                /* @__PURE__ */ jsx("div", { className: "text-xs text-muted-foreground", children: "Pay when you receive" })
              ] })
            ] })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("section", { className: "mt-16", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-2xl font-bold", children: "Customer reviews" }),
        /* @__PURE__ */ jsx("div", { className: "mt-6 grid gap-4 md:grid-cols-2", children: [{
          n: "Anika",
          t: "Excellent quality, exactly as shown. Highly recommend."
        }, {
          n: "Saman",
          t: "Fast delivery and great packaging. Very happy with the purchase."
        }].map((r) => /* @__PURE__ */ jsxs("div", { className: "rounded-2xl border bg-card p-5", children: [
          /* @__PURE__ */ jsx("div", { className: "text-accent", children: "★★★★★" }),
          /* @__PURE__ */ jsxs("p", { className: "mt-2 text-sm", children: [
            '"',
            r.t,
            '"'
          ] }),
          /* @__PURE__ */ jsx("div", { className: "mt-2 text-xs font-semibold", children: r.n })
        ] }, r.n)) })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
export {
  ProductDetail as component
};
