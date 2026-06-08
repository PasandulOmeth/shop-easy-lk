import { jsxs, jsx } from "react/jsx-runtime";
import { Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { N as Navbar, F as Footer } from "./footer-kBKs7BdD.js";
import { s as supabase } from "./client-Bfcdt1ZO.js";
import { f as formatLKR } from "./format-DDU4PA7l.js";
import { CheckCircle2, Package } from "lucide-react";
import { c as Route } from "./router-BNPD66Lj.js";
import "react";
import "./use-admin-D4NiQE4o.js";
import "@supabase/supabase-js";
import "sonner";
function Confirmation() {
  const {
    id
  } = Route.useParams();
  const {
    data,
    isLoading
  } = useQuery({
    queryKey: ["order", id],
    queryFn: async () => {
      const {
        data: order
      } = await supabase.from("orders").select("*").eq("id", id).maybeSingle();
      const {
        data: items
      } = await supabase.from("order_items").select("*").eq("order_id", id);
      return {
        order,
        items: items ?? []
      };
    }
  });
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsx(Navbar, {}),
    /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "rounded-3xl border bg-card p-8 text-center shadow-[var(--shadow-card)] sm:p-12", children: [
        /* @__PURE__ */ jsx("div", { className: "mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/15 text-success", children: /* @__PURE__ */ jsx(CheckCircle2, { className: "h-9 w-9" }) }),
        /* @__PURE__ */ jsx("h1", { className: "mt-5 text-3xl font-bold", children: "Thank you for your order!" }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 text-muted-foreground", children: "We've received your order and will start preparing it right away. A confirmation has been sent to your email." }),
        data?.order && /* @__PURE__ */ jsxs("div", { className: "mt-6 inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm", children: [
          /* @__PURE__ */ jsx(Package, { className: "h-4 w-4 text-primary" }),
          "Order ID: ",
          /* @__PURE__ */ jsxs("span", { className: "font-mono font-semibold", children: [
            "#",
            data.order.id.slice(0, 8).toUpperCase()
          ] })
        ] })
      ] }),
      isLoading ? null : data?.order ? /* @__PURE__ */ jsxs("div", { className: "mt-6 grid gap-6 md:grid-cols-2", children: [
        /* @__PURE__ */ jsxs("section", { className: "rounded-2xl border bg-card p-6", children: [
          /* @__PURE__ */ jsx("h2", { className: "text-sm font-semibold text-muted-foreground", children: "Delivery to" }),
          /* @__PURE__ */ jsx("p", { className: "mt-2 font-medium", children: data.order.customer_name }),
          /* @__PURE__ */ jsxs("p", { className: "text-sm text-muted-foreground", children: [
            data.order.delivery_address,
            ", ",
            data.order.city
          ] }),
          /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: data.order.customer_phone })
        ] }),
        /* @__PURE__ */ jsxs("section", { className: "rounded-2xl border bg-card p-6", children: [
          /* @__PURE__ */ jsx("h2", { className: "text-sm font-semibold text-muted-foreground", children: "Payment" }),
          /* @__PURE__ */ jsx("p", { className: "mt-2 font-medium", children: data.order.payment_method === "cod" ? "Cash on Delivery" : "Bank Transfer" }),
          /* @__PURE__ */ jsxs("p", { className: "text-sm text-muted-foreground", children: [
            "Status: ",
            /* @__PURE__ */ jsx("span", { className: "capitalize text-foreground", children: data.order.status })
          ] }),
          data.order.payment_method === "bank_transfer" && /* @__PURE__ */ jsxs("div", { className: "mt-3 rounded-lg bg-primary-soft p-3 text-xs text-primary", children: [
            "Please transfer to ",
            /* @__PURE__ */ jsx("strong", { children: "Commercial Bank · 8000123456 · ShopEase (Pvt) Ltd" }),
            " and include your order ID as reference."
          ] })
        ] }),
        /* @__PURE__ */ jsxs("section", { className: "md:col-span-2 rounded-2xl border bg-card p-6", children: [
          /* @__PURE__ */ jsx("h2", { className: "text-sm font-semibold text-muted-foreground", children: "Order summary" }),
          /* @__PURE__ */ jsx("ul", { className: "mt-3 divide-y", children: data.items.map((i) => /* @__PURE__ */ jsxs("li", { className: "flex justify-between py-2.5 text-sm", children: [
            /* @__PURE__ */ jsxs("span", { children: [
              i.product_name,
              " × ",
              i.quantity
            ] }),
            /* @__PURE__ */ jsx("span", { className: "font-medium", children: formatLKR(Number(i.line_total)) })
          ] }, i.id)) }),
          /* @__PURE__ */ jsxs("dl", { className: "mt-4 space-y-1.5 border-t pt-4 text-sm", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsx("dt", { className: "text-muted-foreground", children: "Subtotal" }),
              /* @__PURE__ */ jsx("dd", { children: formatLKR(Number(data.order.subtotal)) })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsx("dt", { className: "text-muted-foreground", children: "Delivery" }),
              /* @__PURE__ */ jsx("dd", { children: Number(data.order.delivery_fee) === 0 ? "FREE" : formatLKR(Number(data.order.delivery_fee)) })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex justify-between border-t pt-2 text-base font-bold", children: [
              /* @__PURE__ */ jsx("dt", { children: "Total" }),
              /* @__PURE__ */ jsx("dd", { children: formatLKR(Number(data.order.total)) })
            ] })
          ] })
        ] })
      ] }) : /* @__PURE__ */ jsx("p", { className: "mt-6 text-center text-sm text-muted-foreground", children: "Order details unavailable." }),
      /* @__PURE__ */ jsxs("div", { className: "mt-8 flex flex-wrap justify-center gap-3", children: [
        /* @__PURE__ */ jsx(Link, { to: "/profile", className: "inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90", children: "View my orders" }),
        /* @__PURE__ */ jsx(Link, { to: "/products", className: "inline-flex h-11 items-center rounded-full border px-6 text-sm font-semibold hover:bg-surface", children: "Continue shopping" })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
export {
  Confirmation as component
};
