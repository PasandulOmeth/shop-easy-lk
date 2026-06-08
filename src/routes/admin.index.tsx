import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Loader2, Plus, Trash2, Pencil, LogOut, ShieldCheck, Package, Tags, X } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAdmin } from "@/hooks/use-admin";
import { formatLKR } from "@/lib/format";

export const Route = createFileRoute("/admin/")({
  head: () => ({ meta: [{ title: "Admin dashboard — ShopEase" }, { name: "robots", content: "noindex" }] }),
  component: AdminDashboard,
});

type Category = { id: string; name: string; slug: string; image_url: string | null };
type Product = {
  id: string; name: string; slug: string; description: string | null;
  price: number; discount_price: number | null; stock: number;
  image_url: string | null; category_id: string | null; featured: boolean;
};

function AdminDashboard() {
  const { isAdmin, loading, user } = useAdmin();
  const navigate = useNavigate();
  const [tab, setTab] = useState<"products" | "categories">("products");

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/admin/login" });
  }, [loading, user, navigate]);

  const signOut = async () => {
    await supabase.auth.signOut();
    navigate({ to: "/admin/login" });
  };

  if (loading) {
    return <div className="flex min-h-screen items-center justify-center"><Loader2 className="h-6 w-6 animate-spin" /></div>;
  }
  if (!user) return null;
  if (!isAdmin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="max-w-md text-center">
          <ShieldCheck className="mx-auto h-12 w-12 text-muted-foreground" />
          <h1 className="mt-4 text-2xl font-bold">Admin access required</h1>
          <p className="mt-2 text-sm text-muted-foreground">Your account is signed in but not an admin.</p>
          <div className="mt-6 flex justify-center gap-2">
            <button onClick={signOut} className="rounded-full border px-4 py-2 text-sm hover:bg-surface">Sign out</button>
            <Link to="/" className="rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground">Back to store</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold">ShopEase Admin</h1>
              <p className="text-xs text-muted-foreground">{user.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link to="/" className="rounded-full border px-3 py-1.5 text-sm hover:bg-surface">View store</Link>
            <button onClick={signOut} className="flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-sm hover:bg-surface">
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav className="flex gap-1">
            {([
              ["products", "Products", Package],
              ["categories", "Categories", Tags],
            ] as const).map(([k, label, Icon]) => (
              <button key={k} onClick={() => setTab(k)} className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition ${tab === k ? "border-primary text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}>
                <Icon className="h-4 w-4" /> {label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {tab === "products" ? <ProductsPanel /> : <CategoriesPanel />}
      </main>
    </div>
  );
}

/* -------- Categories -------- */
function CategoriesPanel() {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ["admin-categories"],
    queryFn: async () => {
      const { data, error } = await supabase.from("categories").select("*").order("name");
      if (error) throw error;
      return data as Category[];
    },
  });
  const [form, setForm] = useState({ name: "", slug: "", image_url: "" });
  const [busy, setBusy] = useState(false);

  const create = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const { error } = await supabase.from("categories").insert({
        name: form.name.trim(),
        slug: form.slug.trim() || form.name.toLowerCase().trim().replace(/\s+/g, "-"),
        image_url: form.image_url.trim() || null,
      });
      if (error) throw error;
      toast.success("Category added");
      setForm({ name: "", slug: "", image_url: "" });
      qc.invalidateQueries({ queryKey: ["admin-categories"] });
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed");
    } finally {
      setBusy(false);
    }
  };

  const del = async (id: string) => {
    if (!confirm("Delete this category?")) return;
    const { error } = await supabase.from("categories").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Deleted");
    qc.invalidateQueries({ queryKey: ["admin-categories"] });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
      <form onSubmit={create} className="space-y-3 rounded-2xl border bg-card p-5 h-fit">
        <h2 className="font-semibold">Add category</h2>
        <Field label="Name"><input className="w-full rounded-lg border bg-background px-3 py-2 text-sm" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></Field>
        <Field label="Slug (optional)"><input className="w-full rounded-lg border bg-background px-3 py-2 text-sm" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="auto" /></Field>
        <Field label="Image URL"><input className="w-full rounded-lg border bg-background px-3 py-2 text-sm" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} placeholder="https://…" /></Field>
        <button disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-full bg-primary py-2.5 text-sm font-semibold text-primary-foreground disabled:opacity-50">
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />} Add category
        </button>
      </form>

      <div className="rounded-2xl border bg-card overflow-hidden">
        {isLoading ? (
          <div className="p-6 text-sm text-muted-foreground">Loading…</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-surface text-left text-xs uppercase text-muted-foreground">
              <tr><th className="p-3">Image</th><th className="p-3">Name</th><th className="p-3">Slug</th><th className="p-3"></th></tr>
            </thead>
            <tbody>
              {(data ?? []).map((c) => (
                <tr key={c.id} className="border-t">
                  <td className="p-3">{c.image_url ? <img src={c.image_url} alt={c.name} className="h-10 w-10 rounded object-cover" /> : <div className="h-10 w-10 rounded bg-surface" />}</td>
                  <td className="p-3 font-medium">{c.name}</td>
                  <td className="p-3 text-muted-foreground">{c.slug}</td>
                  <td className="p-3 text-right">
                    <button onClick={() => del(c.id)} className="text-destructive hover:underline"><Trash2 className="h-4 w-4" /></button>
                  </td>
                </tr>
              ))}
              {data?.length === 0 && <tr><td colSpan={4} className="p-6 text-center text-muted-foreground">No categories yet</td></tr>}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

/* -------- Products -------- */
const emptyProduct = { name: "", slug: "", description: "", price: "", discount_price: "", stock: "0", image_url: "", category_id: "", featured: false };

function ProductsPanel() {
  const qc = useQueryClient();
  const cats = useQuery({
    queryKey: ["admin-categories"],
    queryFn: async () => {
      const { data, error } = await supabase.from("categories").select("*").order("name");
      if (error) throw error;
      return data as Category[];
    },
  });
  const prods = useQuery({
    queryKey: ["admin-products"],
    queryFn: async () => {
      const { data, error } = await supabase.from("products").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data as Product[];
    },
  });

  const [editing, setEditing] = useState<Product | null>(null);
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState(emptyProduct);
  const [busy, setBusy] = useState(false);

  const openNew = () => { setEditing(null); setForm(emptyProduct); setOpen(true); };
  const openEdit = (p: Product) => {
    setEditing(p);
    setForm({
      name: p.name, slug: p.slug, description: p.description ?? "",
      price: String(p.price), discount_price: p.discount_price?.toString() ?? "",
      stock: String(p.stock), image_url: p.image_url ?? "",
      category_id: p.category_id ?? "", featured: p.featured,
    });
    setOpen(true);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    try {
      const payload = {
        name: form.name.trim(),
        slug: form.slug.trim() || form.name.toLowerCase().trim().replace(/\s+/g, "-"),
        description: form.description.trim() || null,
        price: Number(form.price),
        discount_price: form.discount_price ? Number(form.discount_price) : null,
        stock: Number(form.stock),
        image_url: form.image_url.trim() || null,
        category_id: form.category_id || null,
        featured: form.featured,
      };
      const { error } = editing
        ? await supabase.from("products").update(payload).eq("id", editing.id)
        : await supabase.from("products").insert(payload);
      if (error) throw error;
      toast.success(editing ? "Product updated" : "Product added");
      setOpen(false);
      qc.invalidateQueries({ queryKey: ["admin-products"] });
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Failed");
    } finally {
      setBusy(false);
    }
  };

  const del = async (id: string) => {
    if (!confirm("Delete this product?")) return;
    const { error } = await supabase.from("products").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Deleted");
    qc.invalidateQueries({ queryKey: ["admin-products"] });
  };

  return (
    <>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-bold">Products</h2>
        <button onClick={openNew} className="flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">
          <Plus className="h-4 w-4" /> New product
        </button>
      </div>

      <div className="rounded-2xl border bg-card overflow-hidden">
        {prods.isLoading ? (
          <div className="p-6 text-sm text-muted-foreground">Loading…</div>
        ) : (
          <table className="w-full text-sm">
            <thead className="bg-surface text-left text-xs uppercase text-muted-foreground">
              <tr><th className="p-3">Image</th><th className="p-3">Name</th><th className="p-3">Price</th><th className="p-3">Stock</th><th className="p-3">Featured</th><th className="p-3"></th></tr>
            </thead>
            <tbody>
              {(prods.data ?? []).map((p) => (
                <tr key={p.id} className="border-t">
                  <td className="p-3">{p.image_url ? <img src={p.image_url} alt={p.name} className="h-10 w-10 rounded object-cover" /> : <div className="h-10 w-10 rounded bg-surface" />}</td>
                  <td className="p-3 font-medium">{p.name}</td>
                  <td className="p-3">
                    {p.discount_price ? (
                      <span><span className="font-semibold">{formatLKR(p.discount_price)}</span> <span className="text-xs text-muted-foreground line-through">{formatLKR(p.price)}</span></span>
                    ) : (
                      <span className="font-semibold">{formatLKR(p.price)}</span>
                    )}
                  </td>
                  <td className="p-3">{p.stock}</td>
                  <td className="p-3">{p.featured ? "Yes" : "—"}</td>
                  <td className="p-3 text-right">
                    <button onClick={() => openEdit(p)} className="mr-3 text-muted-foreground hover:text-foreground"><Pencil className="h-4 w-4" /></button>
                    <button onClick={() => del(p.id)} className="text-destructive"><Trash2 className="h-4 w-4" /></button>
                  </td>
                </tr>
              ))}
              {prods.data?.length === 0 && <tr><td colSpan={6} className="p-6 text-center text-muted-foreground">No products yet</td></tr>}
            </tbody>
          </table>
        )}
      </div>

      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setOpen(false)}>
          <form onSubmit={save} onClick={(e) => e.stopPropagation()} className="w-full max-w-2xl rounded-2xl bg-card p-6 shadow-xl max-h-[90vh] overflow-y-auto">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-bold">{editing ? "Edit product" : "New product"}</h3>
              <button type="button" onClick={() => setOpen(false)}><X className="h-5 w-5" /></button>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Field label="Name"><input className="w-full rounded-lg border bg-background px-3 py-2 text-sm" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></Field>
              <Field label="Slug (optional)"><input className="w-full rounded-lg border bg-background px-3 py-2 text-sm" value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} placeholder="auto" /></Field>
              <Field label="Price (LKR)"><input type="number" step="0.01" className="w-full rounded-lg border bg-background px-3 py-2 text-sm" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} required /></Field>
              <Field label="Discount price (optional)"><input type="number" step="0.01" className="w-full rounded-lg border bg-background px-3 py-2 text-sm" value={form.discount_price} onChange={(e) => setForm({ ...form, discount_price: e.target.value })} /></Field>
              <Field label="Stock"><input type="number" className="w-full rounded-lg border bg-background px-3 py-2 text-sm" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} required /></Field>
              <Field label="Category">
                <select className="w-full rounded-lg border bg-background px-3 py-2 text-sm" value={form.category_id} onChange={(e) => setForm({ ...form, category_id: e.target.value })}>
                  <option value="">— None —</option>
                  {(cats.data ?? []).map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
              </Field>
              <div className="sm:col-span-2">
                <Field label="Image URL"><input className="w-full rounded-lg border bg-background px-3 py-2 text-sm" value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} placeholder="https://…" /></Field>
              </div>
              <div className="sm:col-span-2">
                <Field label="Description"><textarea rows={3} className="w-full rounded-lg border bg-background px-3 py-2 text-sm" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></Field>
              </div>
              <label className="flex items-center gap-2 text-sm sm:col-span-2">
                <input type="checkbox" checked={form.featured} onChange={(e) => setForm({ ...form, featured: e.target.checked })} />
                Featured on homepage
              </label>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <button type="button" onClick={() => setOpen(false)} className="rounded-full border px-4 py-2 text-sm">Cancel</button>
              <button disabled={busy} className="flex items-center gap-2 rounded-full bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-50">
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                {editing ? "Save changes" : "Create product"}
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1 block text-xs font-medium text-muted-foreground">{label}</label>
      {children}
    </div>
  );
}
