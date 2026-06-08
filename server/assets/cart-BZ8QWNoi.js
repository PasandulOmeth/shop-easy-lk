import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { u as useCart, c as cartSubtotal, N as Navbar, b as updateQty, r as removeFromCart, F as Footer } from "./footer-kBKs7BdD.js";
import { f as formatLKR } from "./format-DDU4PA7l.js";
import { ShoppingBag, Minus, Plus, Trash2 } from "lucide-react";
import "react";
import "./use-admin-D4NiQE4o.js";
import "./client-Bfcdt1ZO.js";
import "@supabase/supabase-js";
const DELIVERY_THRESHOLD = 1e4;
const DELIVERY_FEE = 450;
function CartPage() {
  const items = useCart();
  const subtotal = cartSubtotal(items);
  const delivery = subtotal === 0 ? 0 : subtotal >= DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsx(Navbar, {}),
    /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold", children: "Your cart" }),
      /* @__PURE__ */ jsxs("p", { className: "mt-1 text-sm text-muted-foreground", children: [
        items.length,
        " ",
        items.length === 1 ? "item" : "items"
      ] }),
      items.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "mt-10 rounded-3xl border bg-card p-16 text-center", children: [
        /* @__PURE__ */ jsx(ShoppingBag, { className: "mx-auto h-12 w-12 text-muted-foreground" }),
        /* @__PURE__ */ jsx("h2", { className: "mt-4 text-xl font-semibold", children: "Your cart is empty" }),
        /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Browse our store to find something you love." }),
        /* @__PURE__ */ jsx(Link, { to: "/products", className: "mt-6 inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90", children: "Continue shopping" })
      ] }) : /* @__PURE__ */ jsxs("div", { className: "mt-8 grid gap-8 lg:grid-cols-[1fr_360px]", children: [
        /* @__PURE__ */ jsx("ul", { className: "space-y-3", children: items.map((i) => /* @__PURE__ */ jsxs("li", { className: "flex gap-4 rounded-2xl border bg-card p-4", children: [
          /* @__PURE__ */ jsx(Link, { to: "/products/$slug", params: {
            slug: i.slug
          }, className: "block h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-muted", children: i.image_url && /* @__PURE__ */ jsx("img", { src: i.image_url, alt: i.name, className: "h-full w-full object-cover" }) }),
          /* @__PURE__ */ jsxs("div", { className: "flex min-w-0 flex-1 flex-col", children: [
            /* @__PURE__ */ jsx(Link, { to: "/products/$slug", params: {
              slug: i.slug
            }, className: "line-clamp-2 font-medium hover:text-primary", children: i.name }),
            /* @__PURE__ */ jsxs("div", { className: "text-sm text-muted-foreground", children: [
              formatLKR(i.price),
              " each"
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "mt-auto flex items-center justify-between", children: [
              /* @__PURE__ */ jsxs("div", { className: "inline-flex items-center rounded-full border", children: [
                /* @__PURE__ */ jsx("button", { onClick: () => updateQty(i.id, i.quantity - 1), className: "flex h-9 w-9 items-center justify-center text-muted-foreground hover:text-foreground", children: /* @__PURE__ */ jsx(Minus, { className: "h-3.5 w-3.5" }) }),
                /* @__PURE__ */ jsx("span", { className: "w-8 text-center text-sm font-semibold", children: i.quantity }),
                /* @__PURE__ */ jsx("button", { onClick: () => updateQty(i.id, i.quantity + 1), className: "flex h-9 w-9 items-center justify-center text-muted-foreground hover:text-foreground", children: /* @__PURE__ */ jsx(Plus, { className: "h-3.5 w-3.5" }) })
              ] }),
              /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
                /* @__PURE__ */ jsx("span", { className: "font-semibold", children: formatLKR(i.price * i.quantity) }),
                /* @__PURE__ */ jsx("button", { onClick: () => removeFromCart(i.id), className: "text-muted-foreground hover:text-destructive", "aria-label": "Remove", children: /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4" }) })
              ] })
            ] })
          ] })
        ] }, i.id)) }),
        /* @__PURE__ */ jsxs("aside", { className: "h-fit rounded-2xl border bg-card p-6 lg:sticky lg:top-24", children: [
          /* @__PURE__ */ jsx("h2", { className: "text-lg font-semibold", children: "Order summary" }),
          /* @__PURE__ */ jsxs("dl", { className: "mt-4 space-y-3 text-sm", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsx("dt", { className: "text-muted-foreground", children: "Subtotal" }),
              /* @__PURE__ */ jsx("dd", { className: "font-medium", children: formatLKR(subtotal) })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsx("dt", { className: "text-muted-foreground", children: "Delivery" }),
              /* @__PURE__ */ jsx("dd", { className: "font-medium", children: delivery === 0 ? /* @__PURE__ */ jsx("span", { className: "text-success", children: "FREE" }) : formatLKR(delivery) })
            ] }),
            delivery > 0 && /* @__PURE__ */ jsxs("div", { className: "rounded-lg bg-primary-soft px-3 py-2 text-xs text-primary", children: [
              "Add ",
              formatLKR(DELIVERY_THRESHOLD - subtotal),
              " more for free delivery"
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "border-t pt-3 flex justify-between text-base", children: [
              /* @__PURE__ */ jsx("dt", { className: "font-semibold", children: "Total" }),
              /* @__PURE__ */ jsx("dd", { className: "font-bold", children: formatLKR(total) })
            ] })
          ] }),
          /* @__PURE__ */ jsx(Link, { to: "/checkout", className: "mt-6 flex h-12 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90", children: "Proceed to checkout" }),
          /* @__PURE__ */ jsx(Link, { to: "/products", className: "mt-2 flex h-11 items-center justify-center rounded-full text-sm font-medium hover:bg-surface", children: "Continue shopping" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
export {
  CartPage as component
};
