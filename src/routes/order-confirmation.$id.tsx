import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { supabase } from "@/integrations/supabase/client";
import { formatLKR } from "@/lib/format";
import { CheckCircle2, Package } from "lucide-react";

export const Route = createFileRoute("/order-confirmation/$id")({
  head: () => ({ meta: [{ title: "Order confirmed — ShopEase" }] }),
  component: Confirmation,
});

function Confirmation() {
  const { id } = Route.useParams();
  const { data, isLoading } = useQuery({
    queryKey: ["order", id],
    queryFn: async () => {
      const { data: order } = await supabase.from("orders").select("*").eq("id", id).maybeSingle();
      const { data: items } = await supabase.from("order_items").select("*").eq("order_id", id);
      return { order, items: items ?? [] };
    },
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-3xl border bg-card p-8 text-center shadow-[var(--shadow-card)] sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success/15 text-success">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h1 className="mt-5 text-3xl font-bold">Thank you for your order!</h1>
          <p className="mt-2 text-muted-foreground">
            We've received your order and will start preparing it right away. A confirmation has been sent to your email.
          </p>
          {data?.order && (
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-surface px-4 py-2 text-sm">
              <Package className="h-4 w-4 text-primary" />
              Order ID: <span className="font-mono font-semibold">#{data.order.id.slice(0, 8).toUpperCase()}</span>
            </div>
          )}
        </div>

        {isLoading ? null : data?.order ? (
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <section className="rounded-2xl border bg-card p-6">
              <h2 className="text-sm font-semibold text-muted-foreground">Delivery to</h2>
              <p className="mt-2 font-medium">{data.order.customer_name}</p>
              <p className="text-sm text-muted-foreground">{data.order.delivery_address}, {data.order.city}</p>
              <p className="text-sm text-muted-foreground">{data.order.customer_phone}</p>
            </section>
            <section className="rounded-2xl border bg-card p-6">
              <h2 className="text-sm font-semibold text-muted-foreground">Payment</h2>
              <p className="mt-2 font-medium">{data.order.payment_method === "cod" ? "Cash on Delivery" : "Bank Transfer"}</p>
              <p className="text-sm text-muted-foreground">Status: <span className="capitalize text-foreground">{data.order.status}</span></p>
              {data.order.payment_method === "bank_transfer" && (
                <div className="mt-3 rounded-lg bg-primary-soft p-3 text-xs text-primary">
                  Please transfer to <strong>Commercial Bank · 8000123456 · ShopEase (Pvt) Ltd</strong> and include your order ID as reference.
                </div>
              )}
            </section>
            <section className="md:col-span-2 rounded-2xl border bg-card p-6">
              <h2 className="text-sm font-semibold text-muted-foreground">Order summary</h2>
              <ul className="mt-3 divide-y">
                {data.items.map((i) => (
                  <li key={i.id} className="flex justify-between py-2.5 text-sm">
                    <span>{i.product_name} × {i.quantity}</span>
                    <span className="font-medium">{formatLKR(Number(i.line_total))}</span>
                  </li>
                ))}
              </ul>
              <dl className="mt-4 space-y-1.5 border-t pt-4 text-sm">
                <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd>{formatLKR(Number(data.order.subtotal))}</dd></div>
                <div className="flex justify-between"><dt className="text-muted-foreground">Delivery</dt><dd>{Number(data.order.delivery_fee) === 0 ? "FREE" : formatLKR(Number(data.order.delivery_fee))}</dd></div>
                <div className="flex justify-between border-t pt-2 text-base font-bold"><dt>Total</dt><dd>{formatLKR(Number(data.order.total))}</dd></div>
              </dl>
            </section>
          </div>
        ) : (
          <p className="mt-6 text-center text-sm text-muted-foreground">Order details unavailable.</p>
        )}

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/profile" className="inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90">View my orders</Link>
          <Link to="/products" className="inline-flex h-11 items-center rounded-full border px-6 text-sm font-semibold hover:bg-surface">Continue shopping</Link>
        </div>
      </div>
      <Footer />
    </div>
  );
}
