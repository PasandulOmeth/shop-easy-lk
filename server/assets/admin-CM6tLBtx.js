import { jsx, jsxs } from "react/jsx-runtime";
import { useNavigate, Link } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Loader2, ShieldCheck, Plus, Pencil, Trash2, X } from "lucide-react";
import { N as Navbar, F as Footer } from "./footer-kBKs7BdD.js";
import { a as useAdmin } from "./use-admin-D4NiQE4o.js";
import { s as supabase } from "./client-Bfcdt1ZO.js";
import { f as formatLKR } from "./format-DDU4PA7l.js";
import "@supabase/supabase-js";
function slugify(s) {
  return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
function AdminPage() {
  const {
    isAdmin,
    loading,
    user
  } = useAdmin();
  const navigate = useNavigate();
  const [tab, setTab] = useState("products");
  const [claiming, setClaiming] = useState(false);
  useEffect(() => {
    if (loading) return;
    if (!user) {
      navigate({
        to: "/admin/login"
      });
      return;
    }
  }, [loading, user, navigate]);
  const claimAdmin = async () => {
    if (!user) return;
    setClaiming(true);
    const {
      error
    } = await supabase.from("user_roles").insert({
      user_id: user.id,
      role: "admin"
    });
    setClaiming(false);
    if (error) {
      toast.error("Could not claim admin. An admin may already exist — ask them to promote you.");
    } else {
      toast.success("You are now an admin!");
      window.location.reload();
    }
  };
  const signOut = async () => {
    await supabase.auth.signOut();
    navigate({
      to: "/admin/login"
    });
  };
  if (loading || !user) {
    return /* @__PURE__ */ jsx("div", { className: "flex min-h-screen items-center justify-center", children: /* @__PURE__ */ jsx(Loader2, { className: "h-6 w-6 animate-spin" }) });
  }
  if (!isAdmin) {
    return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background", children: [
      /* @__PURE__ */ jsx(Navbar, {}),
      /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-md px-4 py-20 text-center", children: [
        /* @__PURE__ */ jsx(ShieldCheck, { className: "mx-auto h-12 w-12 text-primary" }),
        /* @__PURE__ */ jsx("h1", { className: "mt-4 text-2xl font-bold", children: "Admin access required" }),
        /* @__PURE__ */ jsxs("p", { className: "mt-2 text-sm text-muted-foreground", children: [
          "You are signed in as ",
          /* @__PURE__ */ jsx("span", { className: "font-medium text-foreground", children: user.email }),
          ", but this account does not have admin privileges."
        ] }),
        /* @__PURE__ */ jsx("p", { className: "mt-2 text-sm text-muted-foreground", children: "If no admin exists yet, you can claim it now. Otherwise sign in with an admin account." }),
        /* @__PURE__ */ jsxs("div", { className: "mt-6 flex flex-col items-center gap-2", children: [
          /* @__PURE__ */ jsxs("button", { onClick: claimAdmin, disabled: claiming, className: "inline-flex items-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50", children: [
            claiming && /* @__PURE__ */ jsx(Loader2, { className: "h-4 w-4 animate-spin" }),
            "Claim admin role"
          ] }),
          /* @__PURE__ */ jsx("button", { onClick: signOut, className: "text-sm text-muted-foreground hover:text-foreground", children: "Sign out and use a different account" }),
          /* @__PURE__ */ jsx(Link, { to: "/", className: "text-sm text-muted-foreground hover:text-foreground", children: "← Back to store" })
        ] })
      ] })
    ] });
  }
  return /* @__PURE__ */ jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsx(Navbar, {}),
    /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8", children: [
      /* @__PURE__ */ jsxs("div", { className: "flex flex-wrap items-end justify-between gap-4", children: [
        /* @__PURE__ */ jsxs("div", { children: [
          /* @__PURE__ */ jsx("h1", { className: "text-3xl font-bold", children: "Admin Dashboard" }),
          /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-muted-foreground", children: "Manage your store's products and categories." })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "flex gap-1 rounded-full border bg-surface p-1", children: ["products", "categories"].map((t) => /* @__PURE__ */ jsx("button", { onClick: () => setTab(t), className: `rounded-full px-4 py-1.5 text-sm font-medium capitalize transition ${tab === t ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`, children: t }, t)) })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "mt-8", children: tab === "products" ? /* @__PURE__ */ jsx(ProductsPanel, {}) : /* @__PURE__ */ jsx(CategoriesPanel, {}) })
    ] }),
    /* @__PURE__ */ jsx(Footer, {})
  ] });
}
function ProductsPanel() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [creating, setCreating] = useState(false);
  const load = async () => {
    setLoading(true);
    const [{
      data: p
    }, {
      data: c
    }] = await Promise.all([supabase.from("products").select("*").order("created_at", {
      ascending: false
    }), supabase.from("categories").select("*").order("name")]);
    setProducts(p ?? []);
    setCategories(c ?? []);
    setLoading(false);
  };
  useEffect(() => {
    void load();
  }, []);
  const remove = async (id) => {
    if (!confirm("Delete this product? This cannot be undone.")) return;
    const {
      error
    } = await supabase.from("products").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Product deleted");
    void load();
  };
  if (loading) {
    return /* @__PURE__ */ jsx("div", { className: "flex justify-center py-12", children: /* @__PURE__ */ jsx(Loader2, { className: "h-6 w-6 animate-spin text-muted-foreground" }) });
  }
  return /* @__PURE__ */ jsxs("div", { children: [
    /* @__PURE__ */ jsxs("div", { className: "mb-4 flex items-center justify-between", children: [
      /* @__PURE__ */ jsxs("p", { className: "text-sm text-muted-foreground", children: [
        products.length,
        " products"
      ] }),
      /* @__PURE__ */ jsxs("button", { onClick: () => setCreating(true), className: "inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90", children: [
        /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" }),
        " New product"
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "overflow-hidden rounded-2xl border bg-card", children: /* @__PURE__ */ jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsx("thead", { className: "bg-surface text-left text-xs uppercase tracking-wide text-muted-foreground", children: /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3", children: "Product" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3", children: "Price" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3", children: "Stock" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3", children: "Category" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3 text-right", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsxs("tbody", { children: [
        products.map((p) => {
          const cat = categories.find((c) => c.id === p.category_id);
          return /* @__PURE__ */ jsxs("tr", { className: "border-t", children: [
            /* @__PURE__ */ jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
              p.image_url && /* @__PURE__ */ jsx("img", { src: p.image_url, alt: "", className: "h-10 w-10 rounded-lg object-cover" }),
              /* @__PURE__ */ jsxs("div", { children: [
                /* @__PURE__ */ jsx("div", { className: "font-medium", children: p.name }),
                /* @__PURE__ */ jsx("div", { className: "text-xs text-muted-foreground", children: p.slug })
              ] })
            ] }) }),
            /* @__PURE__ */ jsx("td", { className: "px-4 py-3", children: formatLKR(p.discount_price ?? p.price) }),
            /* @__PURE__ */ jsx("td", { className: "px-4 py-3", children: p.stock }),
            /* @__PURE__ */ jsx("td", { className: "px-4 py-3 text-muted-foreground", children: cat?.name ?? "—" }),
            /* @__PURE__ */ jsxs("td", { className: "px-4 py-3 text-right", children: [
              /* @__PURE__ */ jsx("button", { onClick: () => setEditing(p), className: "inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-surface", children: /* @__PURE__ */ jsx(Pencil, { className: "h-4 w-4" }) }),
              /* @__PURE__ */ jsx("button", { onClick: () => remove(p.id), className: "inline-flex h-8 w-8 items-center justify-center rounded-full text-destructive hover:bg-destructive/10", children: /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4" }) })
            ] })
          ] }, p.id);
        }),
        products.length === 0 && /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", { colSpan: 5, className: "px-4 py-8 text-center text-muted-foreground", children: "No products yet" }) })
      ] })
    ] }) }),
    (creating || editing) && /* @__PURE__ */ jsx(ProductModal, { categories, product: editing, onClose: () => {
      setEditing(null);
      setCreating(false);
    }, onSaved: () => {
      setEditing(null);
      setCreating(false);
      void load();
    } })
  ] });
}
function ProductModal({
  categories,
  product,
  onClose,
  onSaved
}) {
  const [form, setForm] = useState({
    name: product?.name ?? "",
    slug: product?.slug ?? "",
    description: product?.description ?? "",
    price: product?.price?.toString() ?? "",
    discount_price: product?.discount_price?.toString() ?? "",
    stock: product?.stock?.toString() ?? "0",
    image_url: product?.image_url ?? "",
    category_id: product?.category_id ?? "",
    featured: product?.featured ?? false
  });
  const [saving, setSaving] = useState(false);
  const set = (k, v) => setForm((f) => ({
    ...f,
    [k]: v
  }));
  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.price) return toast.error("Name and price are required");
    setSaving(true);
    const payload = {
      name: form.name,
      slug: form.slug || slugify(form.name),
      description: form.description || null,
      price: Number(form.price),
      discount_price: form.discount_price ? Number(form.discount_price) : null,
      stock: Number(form.stock) || 0,
      image_url: form.image_url || null,
      category_id: form.category_id || null,
      featured: form.featured
    };
    const {
      error
    } = product ? await supabase.from("products").update(payload).eq("id", product.id) : await supabase.from("products").insert(payload);
    setSaving(false);
    if (error) return toast.error(error.message);
    toast.success(product ? "Product updated" : "Product created");
    onSaved();
  };
  return /* @__PURE__ */ jsx(Modal, { title: product ? "Edit product" : "New product", onClose, children: /* @__PURE__ */ jsxs("form", { onSubmit: submit, className: "space-y-4", children: [
    /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 gap-4 sm:grid-cols-2", children: [
      /* @__PURE__ */ jsx(Field, { label: "Name", children: /* @__PURE__ */ jsx("input", { className: "input", value: form.name, onChange: (e) => set("name", e.target.value), required: true }) }),
      /* @__PURE__ */ jsx(Field, { label: "Slug (optional)", children: /* @__PURE__ */ jsx("input", { className: "input", value: form.slug, placeholder: "auto-generated", onChange: (e) => set("slug", e.target.value) }) }),
      /* @__PURE__ */ jsx(Field, { label: "Price (LKR)", children: /* @__PURE__ */ jsx("input", { type: "number", step: "0.01", className: "input", value: form.price, onChange: (e) => set("price", e.target.value), required: true }) }),
      /* @__PURE__ */ jsx(Field, { label: "Discount price (LKR)", children: /* @__PURE__ */ jsx("input", { type: "number", step: "0.01", className: "input", value: form.discount_price, onChange: (e) => set("discount_price", e.target.value) }) }),
      /* @__PURE__ */ jsx(Field, { label: "Stock", children: /* @__PURE__ */ jsx("input", { type: "number", className: "input", value: form.stock, onChange: (e) => set("stock", e.target.value) }) }),
      /* @__PURE__ */ jsx(Field, { label: "Category", children: /* @__PURE__ */ jsxs("select", { className: "input", value: form.category_id, onChange: (e) => set("category_id", e.target.value), children: [
        /* @__PURE__ */ jsx("option", { value: "", children: "— None —" }),
        categories.map((c) => /* @__PURE__ */ jsx("option", { value: c.id, children: c.name }, c.id))
      ] }) })
    ] }),
    /* @__PURE__ */ jsxs(Field, { label: "Image URL", children: [
      /* @__PURE__ */ jsx("input", { className: "input", value: form.image_url, placeholder: "https://...", onChange: (e) => set("image_url", e.target.value) }),
      form.image_url && /* @__PURE__ */ jsx("img", { src: form.image_url, alt: "", className: "mt-2 h-32 w-32 rounded-lg border object-cover" })
    ] }),
    /* @__PURE__ */ jsx(Field, { label: "Description", children: /* @__PURE__ */ jsx("textarea", { className: "input min-h-24", value: form.description, onChange: (e) => set("description", e.target.value) }) }),
    /* @__PURE__ */ jsxs("label", { className: "flex items-center gap-2 text-sm", children: [
      /* @__PURE__ */ jsx("input", { type: "checkbox", checked: form.featured, onChange: (e) => set("featured", e.target.checked) }),
      "Featured on homepage"
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "flex justify-end gap-2 pt-2", children: [
      /* @__PURE__ */ jsx("button", { type: "button", onClick: onClose, className: "rounded-full px-4 py-2 text-sm hover:bg-surface", children: "Cancel" }),
      /* @__PURE__ */ jsxs("button", { type: "submit", disabled: saving, className: "inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50", children: [
        saving && /* @__PURE__ */ jsx(Loader2, { className: "h-4 w-4 animate-spin" }),
        "Save"
      ] })
    ] })
  ] }) });
}
function CategoriesPanel() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [adding, setAdding] = useState(false);
  const load = async () => {
    setLoading(true);
    const {
      data
    } = await supabase.from("categories").select("*").order("name");
    setCategories(data ?? []);
    setLoading(false);
  };
  useEffect(() => {
    void load();
  }, []);
  const add = async (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    setAdding(true);
    const {
      error
    } = await supabase.from("categories").insert({
      name: name.trim(),
      slug: slugify(name),
      image_url: imageUrl || null
    });
    setAdding(false);
    if (error) return toast.error(error.message);
    toast.success("Category added");
    setName("");
    setImageUrl("");
    void load();
  };
  const remove = async (id) => {
    if (!confirm("Delete this category?")) return;
    const {
      error
    } = await supabase.from("categories").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Category deleted");
    void load();
  };
  return /* @__PURE__ */ jsxs("div", { className: "grid grid-cols-1 gap-6 lg:grid-cols-3", children: [
    /* @__PURE__ */ jsxs("form", { onSubmit: add, className: "space-y-4 rounded-2xl border bg-card p-6 lg:col-span-1", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-lg font-semibold", children: "Add category" }),
      /* @__PURE__ */ jsx(Field, { label: "Name", children: /* @__PURE__ */ jsx("input", { className: "input", value: name, onChange: (e) => setName(e.target.value), required: true }) }),
      /* @__PURE__ */ jsx(Field, { label: "Image URL (optional)", children: /* @__PURE__ */ jsx("input", { className: "input", value: imageUrl, placeholder: "https://...", onChange: (e) => setImageUrl(e.target.value) }) }),
      /* @__PURE__ */ jsxs("button", { type: "submit", disabled: adding, className: "inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 disabled:opacity-50", children: [
        adding && /* @__PURE__ */ jsx(Loader2, { className: "h-4 w-4 animate-spin" }),
        /* @__PURE__ */ jsx(Plus, { className: "h-4 w-4" }),
        " Add category"
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "overflow-hidden rounded-2xl border bg-card lg:col-span-2", children: loading ? /* @__PURE__ */ jsx("div", { className: "flex justify-center py-12", children: /* @__PURE__ */ jsx(Loader2, { className: "h-6 w-6 animate-spin text-muted-foreground" }) }) : /* @__PURE__ */ jsxs("table", { className: "w-full text-sm", children: [
      /* @__PURE__ */ jsx("thead", { className: "bg-surface text-left text-xs uppercase tracking-wide text-muted-foreground", children: /* @__PURE__ */ jsxs("tr", { children: [
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3", children: "Category" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3", children: "Slug" }),
        /* @__PURE__ */ jsx("th", { className: "px-4 py-3 text-right", children: "Actions" })
      ] }) }),
      /* @__PURE__ */ jsxs("tbody", { children: [
        categories.map((c) => /* @__PURE__ */ jsxs("tr", { className: "border-t", children: [
          /* @__PURE__ */ jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxs("div", { className: "flex items-center gap-3", children: [
            c.image_url && /* @__PURE__ */ jsx("img", { src: c.image_url, alt: "", className: "h-10 w-10 rounded-lg object-cover" }),
            /* @__PURE__ */ jsx("span", { className: "font-medium", children: c.name })
          ] }) }),
          /* @__PURE__ */ jsx("td", { className: "px-4 py-3 text-muted-foreground", children: c.slug }),
          /* @__PURE__ */ jsx("td", { className: "px-4 py-3 text-right", children: /* @__PURE__ */ jsx("button", { onClick: () => remove(c.id), className: "inline-flex h-8 w-8 items-center justify-center rounded-full text-destructive hover:bg-destructive/10", children: /* @__PURE__ */ jsx(Trash2, { className: "h-4 w-4" }) }) })
        ] }, c.id)),
        categories.length === 0 && /* @__PURE__ */ jsx("tr", { children: /* @__PURE__ */ jsx("td", { colSpan: 3, className: "px-4 py-8 text-center text-muted-foreground", children: "No categories yet" }) })
      ] })
    ] }) })
  ] });
}
function Modal({
  title,
  children,
  onClose
}) {
  return /* @__PURE__ */ jsx("div", { className: "fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/50 p-4 backdrop-blur-sm", children: /* @__PURE__ */ jsxs("div", { className: "my-8 w-full max-w-2xl rounded-2xl border bg-card p-6 shadow-xl", children: [
    /* @__PURE__ */ jsxs("div", { className: "mb-4 flex items-center justify-between", children: [
      /* @__PURE__ */ jsx("h2", { className: "text-lg font-semibold", children: title }),
      /* @__PURE__ */ jsx("button", { onClick: onClose, className: "inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-surface", children: /* @__PURE__ */ jsx(X, { className: "h-4 w-4" }) })
    ] }),
    children
  ] }) });
}
function Field({
  label,
  children
}) {
  return /* @__PURE__ */ jsxs("label", { className: "block", children: [
    /* @__PURE__ */ jsx("span", { className: "mb-1 block text-xs font-medium uppercase tracking-wide text-muted-foreground", children: label }),
    children
  ] });
}
export {
  AdminPage as component
};
