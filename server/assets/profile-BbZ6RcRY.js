import { jsxs, jsx } from "react/jsx-runtime";
import { useNavigate, Link } from "@tanstack/react-router";
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { N as Navbar, F as Footer } from "./footer-kBKs7BdD.js";
import { s as supabase } from "./client-Bfcdt1ZO.js";
import { u as useAuth } from "./use-admin-D4NiQE4o.js";
import { f as formatLKR } from "./format-DDU4PA7l.js";
import { User, LogOut, Package } from "lucide-react";
import { toast } from "sonner";
import "@supabase/supabase-js";
const STATUS_COLORS = {
  pending: "bg-warning/15 text-warning-foreground",
  processing: "bg-primary-soft text-primary",
  shipped: "bg-accent/40 text-accent-foreground",
  delivered: "bg-success/15 text-success",
  cancelled: "bg-destructive/15 text-destructive"
};
function ProfilePage() {
  const {
    user,
    loading
  } = useAuth();
  const navigate = useNavigate();
  useEffect(() => {
    if (!loading && !user) navigate({
      to: "/auth",
      search: {
        redirect: "/profile"
      }
    });
  }, [user, loading, navigate]);
  const {
    data: profile
  } = useQuery({
    enabled: !!user,
    queryKey: ["profile", user?.id],
    queryFn: async () => (await supabase.from("profiles").select("*").eq("id", user.id).maybeSingle()).data
  });
  const {
    data: orders
  } = useQuery({
    enabled: !!user,
    queryKey: ["orders", user?.id],
    queryFn: async () => {
      const {
        data
      } = await supabase.from("orders").select("*, order_items(*)").eq("user_id", user.id).order("created_at", {
        ascending: false
      });
      return data ?? [];
    }
  });
  const signOut = async () => {
    await supabase.auth.signOut();
    toast.success("Signed out");
    navigate({
      to: "/"
    });
  };
  if (!user) return null;
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsx(Navbar, {}),
    /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-center justify-between gap-4", children: [
        /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-4", children: [
          /* @__PURE__ */ jsx("div", { className: "flex h-14 w-14 items-center justify-center rounded-full bg-primary-soft text-primary", children: /* @__PURE__ */ jsx(User, { className: "h-7 w-7" }) }),
          /* @__PURE__ */ jsxs("div", { children: [
            /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold", children: profile?.full_name || "My account" }),
            /* @__PURE__ */ jsx("p", { className: "text-sm text-muted-foreground", children: user.email })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("button", { onClick: signOut, className: "inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium hover:bg-surface", children: [
          /* @__PURE__ */ jsx(LogOut, { className: "h-4 w-4" }),
          " Sign out"
        ] })
      ] }),
      /* @__PURE__ */ jsxs("section", { className: "mt-10", children: [
        /* @__PURE__ */ jsx("h2", { className: "text-xl font-semibold", children: "Order history" }),
        !orders || orders.length === 0 ? /* @__PURE__ */ jsxs("div", { className: "mt-4 rounded-2xl border bg-card p-12 text-center text-muted-foreground", children: [
          /* @__PURE__ */ jsx(Package, { className: "mx-auto h-10 w-10" }),
          /* @__PURE__ */ jsx("p", { className: "mt-3 text-sm", children: "You haven't placed any orders yet." }),
          /* @__PURE__ */ jsx(Link, { to: "/products", className: "mt-4 inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/90", children: "Start shopping" })
        ] }) : /* @__PURE__ */ jsx("ul", { className: "mt-4 space-y-3", children: orders.map((o) => /* @__PURE__ */ jsxs("li", { className: "rounded-2xl border bg-card p-5", children: [
          /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-start justify-between gap-3", children: [
            /* @__PURE__ */ jsxs("div", { children: [
              /* @__PURE__ */ jsxs("div", { className: "font-mono text-xs text-muted-foreground", children: [
                "#",
                o.id.slice(0, 8).toUpperCase()
              ] }),
              /* @__PURE__ */ jsx("div", { className: "text-sm font-semibold", children: new Date(o.created_at).toLocaleDateString("en-LK", {
                year: "numeric",
                month: "short",
                day: "numeric"
              }) }),
              /* @__PURE__ */ jsxs("div", { className: "mt-1 text-xs text-muted-foreground", children: [
                o.order_items?.length ?? 0,
                " items · ",
                o.payment_method === "cod" ? "Cash on Delivery" : "Bank Transfer"
              ] })
            ] }),
            /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsx("span", { className: `rounded-full px-3 py-1 text-xs font-semibold capitalize ${STATUS_COLORS[o.status] ?? "bg-surface"}`, children: o.status }),
              /* @__PURE__ */ jsx("span", { className: "text-lg font-bold", children: formatLKR(Number(o.total)) })
            ] })
          ] }),
          o.order_items && o.order_items.length > 0 && /* @__PURE__ */ jsxs("ul", { className: "mt-3 border-t pt-3 text-sm text-muted-foreground", children: [
            o.order_items.slice(0, 3).map((i) => /* @__PURE__ */ jsxs("li", { className: "flex justify-between py-1", children: [
              /* @__PURE__ */ jsxs("span", { className: "truncate", children: [
                i.product_name,
                " × ",
                i.quantity
              ] }),
              /* @__PURE__ */ jsx("span", { children: formatLKR(Number(i.line_total)) })
            ] }, i.id)),
            o.order_items.length > 3 && /* @__PURE__ */ jsxs("li", { className: "py-1 text-xs", children: [
              "+ ",
              o.order_items.length - 3,
              " more"
            ] })
          ] })
        ] }, o.id)) })
      ] })
    ] }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
export {
  ProfilePage as component
};
