import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { formatLKR } from "@/lib/format";
import { LogOut, Package, User as UserIcon } from "lucide-react";
import { toast } from "sonner";

export const Route = createFileRoute("/profile")({
  head: () => ({ meta: [{ title: "My account — ShopEase" }] }),
  component: ProfilePage,
});

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-warning/15 text-warning-foreground",
  processing: "bg-primary-soft text-primary",
  shipped: "bg-accent/40 text-accent-foreground",
  delivered: "bg-success/15 text-success",
  cancelled: "bg-destructive/15 text-destructive",
};

function ProfilePage() {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && !user) navigate({ to: "/auth", search: { redirect: "/profile" } as never });
  }, [user, loading, navigate]);

  const { data: profile } = useQuery({
    enabled: !!user,
    queryKey: ["profile", user?.id],
    queryFn: async () => (await supabase.from("profiles").select("*").eq("id", user!.id).maybeSingle()).data,
  });

  const { data: orders } = useQuery({
    enabled: !!user,
    queryKey: ["orders", user?.id],
    queryFn: async () => {
      const { data } = await supabase
        .from("orders")
        .select("*, order_items(*)")
        .eq("user_id", user!.id)
        .order("created_at", { ascending: false });
      return data ?? [];
    },
  });

  const signOut = async () => {
    await supabase.auth.signOut();
    toast.success("Signed out");
    navigate({ to: "/" });
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary-soft text-primary">
              <UserIcon className="h-7 w-7" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">{profile?.full_name || "My account"}</h1>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
          </div>
          <button onClick={signOut} className="inline-flex h-10 items-center gap-2 rounded-full border px-4 text-sm font-medium hover:bg-surface">
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>

        <section className="mt-10">
          <h2 className="text-xl font-semibold">Order history</h2>
          {!orders || orders.length === 0 ? (
            <div className="mt-4 rounded-2xl border bg-card p-12 text-center text-muted-foreground">
              <Package className="mx-auto h-10 w-10" />
              <p className="mt-3 text-sm">You haven't placed any orders yet.</p>
              <Link to="/products" className="mt-4 inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground hover:bg-primary/90">Start shopping</Link>
            </div>
          ) : (
            <ul className="mt-4 space-y-3">
              {orders.map((o) => (
                <li key={o.id} className="rounded-2xl border bg-card p-5">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="font-mono text-xs text-muted-foreground">#{o.id.slice(0, 8).toUpperCase()}</div>
                      <div className="text-sm font-semibold">{new Date(o.created_at).toLocaleDateString("en-LK", { year: "numeric", month: "short", day: "numeric" })}</div>
                      <div className="mt-1 text-xs text-muted-foreground">{o.order_items?.length ?? 0} items · {o.payment_method === "cod" ? "Cash on Delivery" : "Bank Transfer"}</div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${STATUS_COLORS[o.status] ?? "bg-surface"}`}>{o.status}</span>
                      <span className="text-lg font-bold">{formatLKR(Number(o.total))}</span>
                    </div>
                  </div>
                  {o.order_items && o.order_items.length > 0 && (
                    <ul className="mt-3 border-t pt-3 text-sm text-muted-foreground">
                      {o.order_items.slice(0, 3).map((i) => (
                        <li key={i.id} className="flex justify-between py-1">
                          <span className="truncate">{i.product_name} × {i.quantity}</span>
                          <span>{formatLKR(Number(i.line_total))}</span>
                        </li>
                      ))}
                      {o.order_items.length > 3 && <li className="py-1 text-xs">+ {o.order_items.length - 3} more</li>}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
      <Footer />
    </div>
  );
}
