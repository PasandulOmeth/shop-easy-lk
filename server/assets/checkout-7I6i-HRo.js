import { jsxs, jsx } from "react/jsx-runtime";
import { useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { z } from "zod";
import { u as useCart, c as cartSubtotal, N as Navbar, F as Footer, a as clearCart } from "./footer-kBKs7BdD.js";
import { u as useAuth } from "./use-admin-D4NiQE4o.js";
import { f as formatLKR } from "./format-DDU4PA7l.js";
import { s as supabase } from "./client-Bfcdt1ZO.js";
import { Lock, Wallet, Banknote, Loader2 } from "lucide-react";
import { toast } from "sonner";
import "@supabase/supabase-js";
const DELIVERY_FEE = 450;
const DELIVERY_THRESHOLD = 1e4;
const schema = z.object({
  customer_name: z.string().trim().min(2, "Name is required").max(120),
  customer_email: z.string().trim().email("Valid email required").max(255),
  customer_phone: z.string().trim().regex(/^[+\d\s-]{7,20}$/, "Valid phone required"),
  delivery_address: z.string().trim().min(5, "Address is required").max(500),
  city: z.string().trim().min(2, "City is required").max(100),
  notes: z.string().trim().max(500).optional(),
  payment_method: z.enum(["cod", "bank_transfer"])
});
function Checkout() {
  const items = useCart();
  const {
    user,
    loading
  } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const subtotal = cartSubtotal(items);
  const delivery = subtotal === 0 ? 0 : subtotal >= DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;
  useEffect(() => {
    if (!loading && !user) {
      toast.info("Please sign in to checkout");
      navigate({
        to: "/auth",
        search: {
          redirect: "/checkout"
        }
      });
    }
  }, [user, loading, navigate]);
  useEffect(() => {
    if (items.length === 0 && !submitting) {
      navigate({
        to: "/cart"
      });
    }
  }, [items.length, navigate, submitting]);
  const [form, setForm] = useState({
    customer_name: "",
    customer_email: user?.email ?? "",
    customer_phone: "",
    delivery_address: "",
    city: "",
    notes: "",
    payment_method: "cod"
  });
  useEffect(() => {
    if (user?.email && !form.customer_email) setForm((f) => ({
      ...f,
      customer_email: user.email
    }));
    if (user) {
      supabase.from("profiles").select("full_name,phone").eq("id", user.id).maybeSingle().then(({
        data
      }) => {
        if (data) setForm((f) => ({
          ...f,
          customer_name: f.customer_name || data.full_name || "",
          customer_phone: f.customer_phone || data.phone || ""
        }));
      });
    }
  }, [user?.id]);
  const submit = async (e) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please fill in all fields correctly");
      return;
    }
    if (!user) return;
    setSubmitting(true);
    try {
      const {
        data: order,
        error
      } = await supabase.from("orders").insert({
        user_id: user.id,
        ...parsed.data,
        subtotal,
        delivery_fee: delivery,
        total
      }).select().single();
      if (error) throw error;
      const {
        error: itemsErr
      } = await supabase.from("order_items").insert(items.map((i) => ({
        order_id: order.id,
        product_id: i.id,
        product_name: i.name,
        unit_price: i.price,
        quantity: i.quantity,
        line_total: i.price * i.quantity
      })));
      if (itemsErr) throw itemsErr;
      await supabase.from("profiles").upsert({
        id: user.id,
        full_name: parsed.data.customer_name,
        phone: parsed.data.customer_phone
      });
      clearCart();
      toast.success("Order placed successfully!");
      navigate({
        to: "/order-confirmation/$id",
        params: {
          id: order.id
        }
      });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Could not place order";
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsx(Navbar, {}),
    /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold", children: "Checkout" }),
      /* @__PURE__ */ jsxs("p", { className: "mt-1 text-sm text-muted-foreground flex items-center gap-2", children: [
        /* @__PURE__ */ jsx(Lock, { className: "h-3.5 w-3.5" }),
        " Your information is secure."
      ] }),
      /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "mt-8 grid gap-8 lg:grid-cols-[1fr_360px]", children: [
        /* @__PURE__ */ jsxs("div", { className: "space-y-6", children: [
          /* @__PURE__ */ jsxs("section", { className: "rounded-2xl border bg-card p-6", children: [
            /* @__PURE__ */ jsx("h2", { className: "text-lg font-semibold", children: "Contact details" }),
            /* @__PURE__ */ jsxs("div", { className: "mt-4 grid gap-4 sm:grid-cols-2", children: [
              /* @__PURE__ */ jsx(Field, { label: "Full name", value: form.customer_name, onChange: (v) => setForm({
                ...form,
                customer_name: v
              }) }),
              /* @__PURE__ */ jsx(Field, { label: "Phone number", placeholder: "+94 77 123 4567", value: form.customer_phone, onChange: (v) => setForm({
                ...form,
                customer_phone: v
              }) }),
              /* @__PURE__ */ jsx("div", { className: "sm:col-span-2", children: /* @__PURE__ */ jsx(Field, { label: "Email", type: "email", value: form.customer_email, onChange: (v) => setForm({
                ...form,
                customer_email: v
              }) }) })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("section", { className: "rounded-2xl border bg-card p-6", children: [
            /* @__PURE__ */ jsx("h2", { className: "text-lg font-semibold", children: "Delivery address" }),
            /* @__PURE__ */ jsxs("div", { className: "mt-4 grid gap-4", children: [
              /* @__PURE__ */ jsx(Field, { label: "Street address", value: form.delivery_address, onChange: (v) => setForm({
                ...form,
                delivery_address: v
              }) }),
              /* @__PURE__ */ jsx(Field, { label: "City", value: form.city, onChange: (v) => setForm({
                ...form,
                city: v
              }) }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium", children: "Order notes (optional)" }),
                /* @__PURE__ */ jsx("textarea", { value: form.notes, onChange: (e) => setForm({
                  ...form,
                  notes: e.target.value
                }), rows: 3, className: "w-full rounded-xl border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("section", { className: "rounded-2xl border bg-card p-6", children: [
            /* @__PURE__ */ jsx("h2", { className: "text-lg font-semibold", children: "Payment method" }),
            /* @__PURE__ */ jsxs("div", { className: "mt-4 grid gap-3 sm:grid-cols-2", children: [
              /* @__PURE__ */ jsx(PaymentOption, { selected: form.payment_method === "cod", onClick: () => setForm({
                ...form,
                payment_method: "cod"
              }), icon: /* @__PURE__ */ jsx(Wallet, { className: "h-5 w-5" }), title: "Cash on Delivery", desc: "Pay in cash when your order arrives" }),
              /* @__PURE__ */ jsx(PaymentOption, { selected: form.payment_method === "bank_transfer", onClick: () => setForm({
                ...form,
                payment_method: "bank_transfer"
              }), icon: /* @__PURE__ */ jsx(Banknote, { className: "h-5 w-5" }), title: "Bank Transfer", desc: "Get bank details after checkout" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("aside", { className: "h-fit rounded-2xl border bg-card p-6 lg:sticky lg:top-24", children: [
          /* @__PURE__ */ jsx("h2", { className: "text-lg font-semibold", children: "Order summary" }),
          /* @__PURE__ */ jsx("ul", { className: "mt-4 max-h-60 space-y-3 overflow-y-auto", children: items.map((i) => /* @__PURE__ */ jsxs("li", { className: "flex gap-3 text-sm", children: [
            /* @__PURE__ */ jsx("div", { className: "h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-muted", children: i.image_url && /* @__PURE__ */ jsx("img", { src: i.image_url, alt: i.name, className: "h-full w-full object-cover" }) }),
            /* @__PURE__ */ jsxs("div", { className: "flex-1", children: [
              /* @__PURE__ */ jsx("div", { className: "line-clamp-1 font-medium", children: i.name }),
              /* @__PURE__ */ jsxs("div", { className: "text-xs text-muted-foreground", children: [
                "Qty ",
                i.quantity
              ] })
            ] }),
            /* @__PURE__ */ jsx("div", { className: "font-semibold", children: formatLKR(i.price * i.quantity) })
          ] }, i.id)) }),
          /* @__PURE__ */ jsxs("dl", { className: "mt-4 space-y-2 border-t pt-4 text-sm", children: [
            /* @__PURE__ */ jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsx("dt", { className: "text-muted-foreground", children: "Subtotal" }),
              /* @__PURE__ */ jsx("dd", { children: formatLKR(subtotal) })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex justify-between", children: [
              /* @__PURE__ */ jsx("dt", { className: "text-muted-foreground", children: "Delivery" }),
              /* @__PURE__ */ jsx("dd", { children: delivery === 0 ? "FREE" : formatLKR(delivery) })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex justify-between border-t pt-2 text-base", children: [
              /* @__PURE__ */ jsx("dt", { className: "font-semibold", children: "Total" }),
              /* @__PURE__ */ jsx("dd", { className: "font-bold", children: formatLKR(total) })
            ] })
          ] }),
          /* @__PURE__ */ jsxs("button", { type: "submit", disabled: submitting, className: "mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50", children: [
            submitting ? /* @__PURE__ */ jsx(Loader2, { className: "h-4 w-4 animate-spin" }) : null,
            "Place order"
          ] }),
          /* @__PURE__ */ jsx(Link, { to: "/cart", className: "mt-2 flex h-10 items-center justify-center text-xs text-muted-foreground hover:text-foreground", children: "Back to cart" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder
}) {
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsx("label", { className: "mb-1.5 block text-sm font-medium", children: label }),
    /* @__PURE__ */ jsx("input", { type, value, onChange: (e) => onChange(e.target.value), placeholder, className: "w-full rounded-xl border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20" })
  ] });
}
function PaymentOption({
  selected,
  onClick,
  icon,
  title,
  desc
}) {
  return /* @__PURE__ */ jsxs("button", { type: "button", onClick, className: `flex items-start gap-3 rounded-xl border p-4 text-left transition ${selected ? "border-primary bg-primary-soft" : "hover:bg-surface"}`, children: [
    /* @__PURE__ */ jsx("span", { className: `flex h-9 w-9 items-center justify-center rounded-lg ${selected ? "bg-primary text-primary-foreground" : "bg-surface text-foreground"}`, children: icon }),
    /* @__PURE__ */ jsxs("div", { children: [
      /* @__PURE__ */ jsx("div", { className: "text-sm font-semibold", children: title }),
      /* @__PURE__ */ jsx("div", { className: "text-xs text-muted-foreground", children: desc })
    ] })
  ] });
}
export {
  Checkout as component
};
