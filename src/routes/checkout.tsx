import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { z } from "zod";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useCart } from "@/hooks/use-cart";
import { useAuth } from "@/hooks/use-auth";
import { cartSubtotal, clearCart } from "@/lib/cart";
import { formatLKR } from "@/lib/format";
import { supabase } from "@/integrations/supabase/client";
import { Banknote, Loader2, Lock, Wallet } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/checkout")({
  head: () => ({ meta: [{ title: "Checkout — ShopEase" }] }),
  component: Checkout,
});

const DELIVERY_FEE = 450;
const DELIVERY_THRESHOLD = 10000;

const schema = z.object({
  customer_name: z.string().trim().min(2, "Name is required").max(120),
  customer_email: z.string().trim().email("Valid email required").max(255),
  customer_phone: z.string().trim().regex(/^[+\d\s-]{7,20}$/, "Valid phone required"),
  delivery_address: z.string().trim().min(5, "Address is required").max(500),
  city: z.string().trim().min(2, "City is required").max(100),
  notes: z.string().trim().max(500).optional(),
  payment_method: z.enum(["cod", "bank_transfer"]),
});

function Checkout() {
  const items = useCart();
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);

  const subtotal = cartSubtotal(items);
  const delivery = subtotal === 0 ? 0 : subtotal >= DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;

  useEffect(() => {
    if (!loading && !user) {
      toast.info("Please sign in to checkout");
      navigate({ to: "/auth", search: { redirect: "/checkout" } as never });
    }
  }, [user, loading, navigate]);

  useEffect(() => {
    if (items.length === 0 && !submitting) {
      navigate({ to: "/cart" });
    }
  }, [items.length, navigate, submitting]);

  const [form, setForm] = useState({
    customer_name: "",
    customer_email: user?.email ?? "",
    customer_phone: "",
    delivery_address: "",
    city: "",
    notes: "",
    payment_method: "cod" as "cod" | "bank_transfer",
  });

  useEffect(() => {
    if (user?.email && !form.customer_email) setForm((f) => ({ ...f, customer_email: user.email! }));
    if (user) {
      supabase.from("profiles").select("full_name,phone").eq("id", user.id).maybeSingle().then(({ data }) => {
        if (data) setForm((f) => ({
          ...f,
          customer_name: f.customer_name || data.full_name || "",
          customer_phone: f.customer_phone || data.phone || "",
        }));
      });
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.issues[0]?.message ?? "Please fill in all fields correctly");
      return;
    }
    if (!user) return;
    setSubmitting(true);
    try {
      const { data: order, error } = await supabase
        .from("orders")
        .insert({
          user_id: user.id,
          ...parsed.data,
          subtotal,
          delivery_fee: delivery,
          total,
        })
        .select()
        .single();
      if (error) throw error;

      const { error: itemsErr } = await supabase.from("order_items").insert(
        items.map((i) => ({
          order_id: order.id,
          product_id: i.id,
          product_name: i.name,
          unit_price: i.price,
          quantity: i.quantity,
          line_total: i.price * i.quantity,
        }))
      );
      if (itemsErr) throw itemsErr;

      // Persist profile snippet
      await supabase.from("profiles").upsert({
        id: user.id,
        full_name: parsed.data.customer_name,
        phone: parsed.data.customer_phone,
      });

      clearCart();
      toast.success("Order placed successfully!");
      navigate({ to: "/order-confirmation/$id", params: { id: order.id } });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Could not place order";
      toast.error(message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold">Checkout</h1>
        <p className="mt-1 text-sm text-muted-foreground flex items-center gap-2"><Lock className="h-3.5 w-3.5" /> Your information is secure.</p>

        <form onSubmit={submit} className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
          <div className="space-y-6">
            <section className="rounded-2xl border bg-card p-6">
              <h2 className="text-lg font-semibold">Contact details</h2>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field label="Full name" value={form.customer_name} onChange={(v) => setForm({ ...form, customer_name: v })} />
                <Field label="Phone number" placeholder="+94 77 123 4567" value={form.customer_phone} onChange={(v) => setForm({ ...form, customer_phone: v })} />
                <div className="sm:col-span-2">
                  <Field label="Email" type="email" value={form.customer_email} onChange={(v) => setForm({ ...form, customer_email: v })} />
                </div>
              </div>
            </section>

            <section className="rounded-2xl border bg-card p-6">
              <h2 className="text-lg font-semibold">Delivery address</h2>
              <div className="mt-4 grid gap-4">
                <Field label="Street address" value={form.delivery_address} onChange={(v) => setForm({ ...form, delivery_address: v })} />
                <Field label="City" value={form.city} onChange={(v) => setForm({ ...form, city: v })} />
                <div>
                  <label className="mb-1.5 block text-sm font-medium">Order notes (optional)</label>
                  <textarea
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    rows={3}
                    className="w-full rounded-xl border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                  />
                </div>
              </div>
            </section>

            <section className="rounded-2xl border bg-card p-6">
              <h2 className="text-lg font-semibold">Payment method</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <PaymentOption
                  selected={form.payment_method === "cod"}
                  onClick={() => setForm({ ...form, payment_method: "cod" })}
                  icon={<Wallet className="h-5 w-5" />}
                  title="Cash on Delivery"
                  desc="Pay in cash when your order arrives"
                />
                <PaymentOption
                  selected={form.payment_method === "bank_transfer"}
                  onClick={() => setForm({ ...form, payment_method: "bank_transfer" })}
                  icon={<Banknote className="h-5 w-5" />}
                  title="Bank Transfer"
                  desc="Get bank details after checkout"
                />
              </div>
            </section>
          </div>

          <aside className="h-fit rounded-2xl border bg-card p-6 lg:sticky lg:top-24">
            <h2 className="text-lg font-semibold">Order summary</h2>
            <ul className="mt-4 max-h-60 space-y-3 overflow-y-auto">
              {items.map((i) => (
                <li key={i.id} className="flex gap-3 text-sm">
                  <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-muted">
                    {i.image_url && <img src={i.image_url} alt={i.name} className="h-full w-full object-cover" />}
                  </div>
                  <div className="flex-1">
                    <div className="line-clamp-1 font-medium">{i.name}</div>
                    <div className="text-xs text-muted-foreground">Qty {i.quantity}</div>
                  </div>
                  <div className="font-semibold">{formatLKR(i.price * i.quantity)}</div>
                </li>
              ))}
            </ul>
            <dl className="mt-4 space-y-2 border-t pt-4 text-sm">
              <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{formatLKR(subtotal)}</dd></div>
              <div className="flex justify-between"><dt className="text-muted-foreground">Delivery</dt><dd>{delivery === 0 ? "FREE" : formatLKR(delivery)}</dd></div>
              <div className="flex justify-between border-t pt-2 text-base"><dt className="font-semibold">Total</dt><dd className="font-bold">{formatLKR(total)}</dd></div>
            </dl>
            <button type="submit" disabled={submitting} className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-50">
              {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              Place order
            </button>
            <Link to="/cart" className="mt-2 flex h-10 items-center justify-center text-xs text-muted-foreground hover:text-foreground">Back to cart</Link>
          </aside>
        </form>
      </div>
      <Footer />
    </div>
  );
}

function Field({ label, value, onChange, type = "text", placeholder }: { label: string; value: string; onChange: (v: string) => void; type?: string; placeholder?: string }) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border bg-background px-4 py-2.5 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
    </div>
  );
}

function PaymentOption({ selected, onClick, icon, title, desc }: { selected: boolean; onClick: () => void; icon: React.ReactNode; title: string; desc: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-start gap-3 rounded-xl border p-4 text-left transition ${selected ? "border-primary bg-primary-soft" : "hover:bg-surface"}`}
    >
      <span className={`flex h-9 w-9 items-center justify-center rounded-lg ${selected ? "bg-primary text-primary-foreground" : "bg-surface text-foreground"}`}>{icon}</span>
      <div>
        <div className="text-sm font-semibold">{title}</div>
        <div className="text-xs text-muted-foreground">{desc}</div>
      </div>
    </button>
  );
}
