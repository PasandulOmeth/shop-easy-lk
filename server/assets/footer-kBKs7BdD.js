import { jsxs, jsx } from "react/jsx-runtime";
import { useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { Store, Search, ShieldCheck, User, ShoppingCart, X, Menu, Facebook, Instagram, Twitter, MapPin, Phone, Mail } from "lucide-react";
import { u as useAuth, a as useAdmin } from "./use-admin-D4NiQE4o.js";
const KEY = "shopease_cart_v1";
const EVT = "shopease:cart";
function getCart() {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}
function save(items) {
  localStorage.setItem(KEY, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent(EVT));
}
function addToCart(item, qty = 1) {
  const items = getCart();
  const existing = items.find((i) => i.id === item.id);
  if (existing) {
    existing.quantity = Math.min(existing.quantity + qty, item.stock);
  } else {
    items.push({ ...item, quantity: Math.min(qty, item.stock) });
  }
  save(items);
}
function updateQty(id, qty) {
  const items = getCart().map(
    (i) => i.id === id ? { ...i, quantity: Math.max(1, Math.min(qty, i.stock)) } : i
  );
  save(items);
}
function removeFromCart(id) {
  save(getCart().filter((i) => i.id !== id));
}
function clearCart() {
  save([]);
}
function cartCount(items) {
  return (items ?? getCart()).reduce((s, i) => s + i.quantity, 0);
}
function cartSubtotal(items) {
  return (items ?? getCart()).reduce((s, i) => s + i.price * i.quantity, 0);
}
const CART_EVENT = EVT;
function useCart() {
  const [items, setItems] = useState([]);
  useEffect(() => {
    const sync = () => setItems(getCart());
    sync();
    window.addEventListener(CART_EVENT, sync);
    window.addEventListener("storage", sync);
    return () => {
      window.removeEventListener(CART_EVENT, sync);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return items;
}
function Navbar() {
  const items = useCart();
  const { user } = useAuth();
  const { isAdmin } = useAdmin();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const count = cartCount(items);
  useEffect(() => setOpen(false), [user]);
  const submit = (e) => {
    e.preventDefault();
    navigate({ to: "/products", search: { q: q || void 0, category: void 0, sort: void 0 } });
  };
  return /* @__PURE__ */ jsxs("header", { className: "sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md", children: [
    /* @__PURE__ */ jsxs("div", { className: "mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxs(Link, { to: "/", className: "flex items-center gap-2 font-bold text-foreground", children: [
        /* @__PURE__ */ jsx("span", { className: "flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground", children: /* @__PURE__ */ jsx(Store, { className: "h-5 w-5" }) }),
        /* @__PURE__ */ jsx("span", { className: "text-lg tracking-tight", children: "ShopEase" })
      ] }),
      /* @__PURE__ */ jsxs("nav", { className: "hidden gap-6 text-sm font-medium text-muted-foreground lg:flex", children: [
        /* @__PURE__ */ jsx(Link, { to: "/", className: "hover:text-foreground", activeProps: { className: "text-foreground" }, activeOptions: { exact: true }, children: "Home" }),
        /* @__PURE__ */ jsx(Link, { to: "/products", className: "hover:text-foreground", activeProps: { className: "text-foreground" }, children: "Shop" }),
        /* @__PURE__ */ jsx(Link, { to: "/products", search: { category: "electronics" }, className: "hover:text-foreground", children: "Electronics" }),
        /* @__PURE__ */ jsx(Link, { to: "/products", search: { category: "fashion" }, className: "hover:text-foreground", children: "Fashion" })
      ] }),
      /* @__PURE__ */ jsx("form", { onSubmit: submit, className: "hidden flex-1 max-w-md md:flex", children: /* @__PURE__ */ jsxs("div", { className: "relative w-full", children: [
        /* @__PURE__ */ jsx(Search, { className: "pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }),
        /* @__PURE__ */ jsx(
          "input",
          {
            value: q,
            onChange: (e) => setQ(e.target.value),
            placeholder: "Search products...",
            className: "w-full rounded-full border bg-surface py-2 pl-10 pr-4 text-sm outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
          }
        )
      ] }) }),
      /* @__PURE__ */ jsxs("div", { className: "ml-auto flex items-center gap-1.5", children: [
        isAdmin && /* @__PURE__ */ jsxs(
          Link,
          {
            to: "/admin",
            className: "hidden h-10 items-center gap-2 rounded-full px-3 text-sm font-medium text-foreground hover:bg-surface sm:flex",
            children: [
              /* @__PURE__ */ jsx(ShieldCheck, { className: "h-4 w-4" }),
              /* @__PURE__ */ jsx("span", { className: "hidden lg:inline", children: "Admin" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs(
          Link,
          {
            to: user ? "/profile" : "/auth",
            className: "hidden h-10 items-center gap-2 rounded-full px-3 text-sm font-medium text-foreground hover:bg-surface sm:flex",
            children: [
              /* @__PURE__ */ jsx(User, { className: "h-4 w-4" }),
              /* @__PURE__ */ jsx("span", { className: "hidden lg:inline", children: user ? "Account" : "Sign in" })
            ]
          }
        ),
        /* @__PURE__ */ jsxs(Link, { to: "/cart", className: "relative flex h-10 w-10 items-center justify-center rounded-full hover:bg-surface", children: [
          /* @__PURE__ */ jsx(ShoppingCart, { className: "h-5 w-5" }),
          count > 0 && /* @__PURE__ */ jsx("span", { className: "absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground", children: count })
        ] }),
        /* @__PURE__ */ jsx("button", { onClick: () => setOpen((v) => !v), className: "flex h-10 w-10 items-center justify-center rounded-full hover:bg-surface lg:hidden", children: open ? /* @__PURE__ */ jsx(X, { className: "h-5 w-5" }) : /* @__PURE__ */ jsx(Menu, { className: "h-5 w-5" }) })
      ] })
    ] }),
    open && /* @__PURE__ */ jsx("div", { className: "border-t bg-background lg:hidden", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 sm:px-6", children: [
      /* @__PURE__ */ jsx("form", { onSubmit: submit, className: "md:hidden", children: /* @__PURE__ */ jsxs("div", { className: "relative", children: [
        /* @__PURE__ */ jsx(Search, { className: "pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" }),
        /* @__PURE__ */ jsx(
          "input",
          {
            value: q,
            onChange: (e) => setQ(e.target.value),
            placeholder: "Search products...",
            className: "w-full rounded-full border bg-surface py-2 pl-10 pr-4 text-sm outline-none focus:border-primary"
          }
        )
      ] }) }),
      /* @__PURE__ */ jsx(Link, { to: "/", className: "rounded-lg px-3 py-2 text-sm hover:bg-surface", children: "Home" }),
      /* @__PURE__ */ jsx(Link, { to: "/products", className: "rounded-lg px-3 py-2 text-sm hover:bg-surface", children: "Shop all" }),
      /* @__PURE__ */ jsx(Link, { to: user ? "/profile" : "/auth", className: "rounded-lg px-3 py-2 text-sm hover:bg-surface", children: user ? "My Account" : "Sign in" })
    ] }) })
  ] });
}
function Footer() {
  return /* @__PURE__ */ jsxs("footer", { className: "mt-20 border-t bg-surface", children: [
    /* @__PURE__ */ jsxs("div", { className: "mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-2 font-bold", children: [
          /* @__PURE__ */ jsx("span", { className: "flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground", children: /* @__PURE__ */ jsx(Store, { className: "h-5 w-5" }) }),
          /* @__PURE__ */ jsx("span", { className: "text-lg", children: "ShopEase" })
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-3 text-sm text-muted-foreground", children: "Sri Lanka's friendly online store. Trusted products, fast island-wide delivery, easy returns." }),
        /* @__PURE__ */ jsxs("div", { className: "mt-4 flex gap-3 text-muted-foreground", children: [
          /* @__PURE__ */ jsx("a", { href: "#", className: "hover:text-primary", children: /* @__PURE__ */ jsx(Facebook, { className: "h-5 w-5" }) }),
          /* @__PURE__ */ jsx("a", { href: "#", className: "hover:text-primary", children: /* @__PURE__ */ jsx(Instagram, { className: "h-5 w-5" }) }),
          /* @__PURE__ */ jsx("a", { href: "#", className: "hover:text-primary", children: /* @__PURE__ */ jsx(Twitter, { className: "h-5 w-5" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h4", { className: "mb-3 text-sm font-semibold", children: "Shop" }),
        /* @__PURE__ */ jsxs("ul", { className: "space-y-2 text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/products", className: "hover:text-foreground", children: "All products" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/products", search: { category: "electronics" }, className: "hover:text-foreground", children: "Electronics" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/products", search: { category: "fashion" }, className: "hover:text-foreground", children: "Fashion" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/products", search: { category: "home-living" }, className: "hover:text-foreground", children: "Home & Living" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h4", { className: "mb-3 text-sm font-semibold", children: "Help" }),
        /* @__PURE__ */ jsxs("ul", { className: "space-y-2 text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/cart", className: "hover:text-foreground", children: "Cart" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx(Link, { to: "/profile", className: "hover:text-foreground", children: "Order tracking" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "#", className: "hover:text-foreground", children: "Shipping & Returns" }) }),
          /* @__PURE__ */ jsx("li", { children: /* @__PURE__ */ jsx("a", { href: "#", className: "hover:text-foreground", children: "FAQ" }) })
        ] })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("h4", { className: "mb-3 text-sm font-semibold", children: "Contact" }),
        /* @__PURE__ */ jsxs("ul", { className: "space-y-2 text-sm text-muted-foreground", children: [
          /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(MapPin, { className: "h-4 w-4" }),
            " Colombo 03, Sri Lanka"
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(Phone, { className: "h-4 w-4" }),
            " +94 11 234 5678"
          ] }),
          /* @__PURE__ */ jsxs("li", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsx(Mail, { className: "h-4 w-4" }),
            " hello@shopease.lk"
          ] })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "border-t", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxs("span", { children: [
        "© ",
        (/* @__PURE__ */ new Date()).getFullYear(),
        " ShopEase. All rights reserved."
      ] }),
      /* @__PURE__ */ jsx("span", { children: "Prices in Sri Lankan Rupees (LKR)" })
    ] }) })
  ] });
}
export {
  Footer as F,
  Navbar as N,
  clearCart as a,
  updateQty as b,
  cartSubtotal as c,
  addToCart as d,
  removeFromCart as r,
  useCart as u
};
