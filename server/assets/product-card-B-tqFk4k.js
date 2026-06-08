import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { e as effectivePrice, f as formatLKR } from "./format-DDU4PA7l.js";
import { d as addToCart } from "./footer-kBKs7BdD.js";
import { Star, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
function ProductCard({ product }) {
  const price = effectivePrice(product.price, product.discount_price);
  const original = typeof product.price === "string" ? parseFloat(product.price) : product.price;
  const hasDiscount = price < original;
  const out = product.stock <= 0;
  return /* @__PURE__ */ jsxs("div", { className: "group flex flex-col overflow-hidden rounded-2xl border bg-card transition-all hover:-translate-y-1 hover:shadow-[var(--shadow-card)]", children: [
    /* @__PURE__ */ jsxs(
      Link,
      {
        to: "/products/$slug",
        params: { slug: product.slug },
        className: "relative block aspect-square overflow-hidden bg-muted",
        children: [
          product.image_url ? /* @__PURE__ */ jsx(
            "img",
            {
              src: product.image_url,
              alt: product.name,
              loading: "lazy",
              className: "h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            }
          ) : /* @__PURE__ */ jsx("div", { className: "flex h-full items-center justify-center text-muted-foreground", children: "No image" }),
          hasDiscount && /* @__PURE__ */ jsxs("span", { className: "absolute left-3 top-3 rounded-full bg-destructive px-2.5 py-1 text-xs font-semibold text-destructive-foreground shadow", children: [
            "-",
            Math.round((original - price) / original * 100),
            "%"
          ] }),
          out && /* @__PURE__ */ jsx("span", { className: "absolute right-3 top-3 rounded-full bg-foreground/80 px-2.5 py-1 text-xs font-semibold text-background", children: "Out of stock" })
        ]
      }
    ),
    /* @__PURE__ */ jsxs("div", { className: "flex flex-1 flex-col gap-3 p-4", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
        /* @__PURE__ */ jsx(
          Link,
          {
            to: "/products/$slug",
            params: { slug: product.slug },
            className: "line-clamp-2 text-sm font-medium leading-snug text-foreground hover:text-primary",
            children: product.name
          }
        ),
        /* @__PURE__ */ jsxs("div", { className: "mt-1.5 flex items-center gap-1 text-xs text-muted-foreground", children: [
          /* @__PURE__ */ jsx(Star, { className: "h-3.5 w-3.5 fill-accent text-accent" }),
          /* @__PURE__ */ jsx("span", { children: Number(product.rating).toFixed(1) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { className: "flex items-end justify-between gap-2", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex flex-col", children: [
          /* @__PURE__ */ jsx("span", { className: "text-lg font-bold text-foreground", children: formatLKR(price) }),
          hasDiscount && /* @__PURE__ */ jsx("span", { className: "text-xs text-muted-foreground line-through", children: formatLKR(original) })
        ] }),
        /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            disabled: out,
            onClick: (e) => {
              e.preventDefault();
              addToCart(
                {
                  id: product.id,
                  slug: product.slug,
                  name: product.name,
                  price,
                  image_url: product.image_url,
                  stock: product.stock
                },
                1
              );
              toast.success("Added to cart");
            },
            className: "flex h-10 w-10 items-center justify-center rounded-full bg-primary text-primary-foreground transition-all hover:scale-105 hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50",
            "aria-label": "Add to cart",
            children: /* @__PURE__ */ jsx(ShoppingCart, { className: "h-4 w-4" })
          }
        )
      ] })
    ] })
  ] });
}
export {
  ProductCard as P
};
