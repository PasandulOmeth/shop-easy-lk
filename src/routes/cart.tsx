import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useCart } from "@/hooks/use-cart";
import { cartSubtotal, removeFromCart, updateQty } from "@/lib/cart";
import { formatLKR } from "@/lib/format";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";

export const Route = createFileRoute("/cart")({
  head: () => ({ meta: [{ title: "Your Cart — ShopEase" }] }),
  component: CartPage,
});

const DELIVERY_THRESHOLD = 10000;
const DELIVERY_FEE = 450;

function CartPage() {
  const items = useCart();
  const subtotal = cartSubtotal(items);
  const delivery = subtotal === 0 ? 0 : subtotal >= DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE;
  const total = subtotal + delivery;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold">Your cart</h1>
        <p className="mt-1 text-sm text-muted-foreground">{items.length} {items.length === 1 ? "item" : "items"}</p>

        {items.length === 0 ? (
          <div className="mt-10 rounded-3xl border bg-card p-16 text-center">
            <ShoppingBag className="mx-auto h-12 w-12 text-muted-foreground" />
            <h2 className="mt-4 text-xl font-semibold">Your cart is empty</h2>
            <p className="mt-1 text-sm text-muted-foreground">Browse our store to find something you love.</p>
            <Link to="/products" className="mt-6 inline-flex h-11 items-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground hover:bg-primary/90">Continue shopping</Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
            <ul className="space-y-3">
              {items.map((i) => (
                <li key={i.id} className="flex gap-4 rounded-2xl border bg-card p-4">
                  <Link to="/products/$slug" params={{ slug: i.slug }} className="block h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-muted">
                    {i.image_url && <img src={i.image_url} alt={i.name} className="h-full w-full object-cover" />}
                  </Link>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <Link to="/products/$slug" params={{ slug: i.slug }} className="line-clamp-2 font-medium hover:text-primary">{i.name}</Link>
                    <div className="text-sm text-muted-foreground">{formatLKR(i.price)} each</div>
                    <div className="mt-auto flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border">
                        <button onClick={() => updateQty(i.id, i.quantity - 1)} className="flex h-9 w-9 items-center justify-center text-muted-foreground hover:text-foreground"><Minus className="h-3.5 w-3.5" /></button>
                        <span className="w-8 text-center text-sm font-semibold">{i.quantity}</span>
                        <button onClick={() => updateQty(i.id, i.quantity + 1)} className="flex h-9 w-9 items-center justify-center text-muted-foreground hover:text-foreground"><Plus className="h-3.5 w-3.5" /></button>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="font-semibold">{formatLKR(i.price * i.quantity)}</span>
                        <button onClick={() => removeFromCart(i.id)} className="text-muted-foreground hover:text-destructive" aria-label="Remove">
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>

            <aside className="h-fit rounded-2xl border bg-card p-6 lg:sticky lg:top-24">
              <h2 className="text-lg font-semibold">Order summary</h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between"><dt className="text-muted-foreground">Subtotal</dt><dd className="font-medium">{formatLKR(subtotal)}</dd></div>
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Delivery</dt>
                  <dd className="font-medium">{delivery === 0 ? <span className="text-success">FREE</span> : formatLKR(delivery)}</dd>
                </div>
                {delivery > 0 && (
                  <div className="rounded-lg bg-primary-soft px-3 py-2 text-xs text-primary">Add {formatLKR(DELIVERY_THRESHOLD - subtotal)} more for free delivery</div>
                )}
                <div className="border-t pt-3 flex justify-between text-base"><dt className="font-semibold">Total</dt><dd className="font-bold">{formatLKR(total)}</dd></div>
              </dl>
              <Link to="/checkout" className="mt-6 flex h-12 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90">
                Proceed to checkout
              </Link>
              <Link to="/products" className="mt-2 flex h-11 items-center justify-center rounded-full text-sm font-medium hover:bg-surface">
                Continue shopping
              </Link>
            </aside>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
