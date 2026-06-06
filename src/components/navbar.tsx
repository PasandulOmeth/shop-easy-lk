import { Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Search, ShoppingCart, User, Menu, X, Store, ShieldCheck } from "lucide-react";
import { useCart } from "@/hooks/use-cart";
import { useAuth } from "@/hooks/use-auth";
import { useAdmin } from "@/hooks/use-admin";
import { cartCount } from "@/lib/cart";

export function Navbar() {
  const items = useCart();
  const { user } = useAuth();
  const { isAdmin } = useAdmin();
  const navigate = useNavigate();
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const count = cartCount(items);

  useEffect(() => setOpen(false), [user]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate({ to: "/products", search: { q: q || undefined, category: undefined, sort: undefined } as never });
  };

  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 font-bold text-foreground">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Store className="h-5 w-5" />
          </span>
          <span className="text-lg tracking-tight">ShopEase</span>
        </Link>

        <nav className="hidden gap-6 text-sm font-medium text-muted-foreground lg:flex">
          <Link to="/" className="hover:text-foreground" activeProps={{ className: "text-foreground" }} activeOptions={{ exact: true }}>Home</Link>
          <Link to="/products" className="hover:text-foreground" activeProps={{ className: "text-foreground" }}>Shop</Link>
          <Link to="/products" search={{ category: "electronics" } as never} className="hover:text-foreground">Electronics</Link>
          <Link to="/products" search={{ category: "fashion" } as never} className="hover:text-foreground">Fashion</Link>
        </nav>

        <form onSubmit={submit} className="hidden flex-1 max-w-md md:flex">
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search products..."
              className="w-full rounded-full border bg-surface py-2 pl-10 pr-4 text-sm outline-none placeholder:text-muted-foreground focus:border-primary focus:ring-2 focus:ring-primary/20"
            />
          </div>
        </form>

        <div className="ml-auto flex items-center gap-1.5">
          {isAdmin && (
            <Link
              to="/admin"
              className="hidden h-10 items-center gap-2 rounded-full px-3 text-sm font-medium text-foreground hover:bg-surface sm:flex"
            >
              <ShieldCheck className="h-4 w-4" />
              <span className="hidden lg:inline">Admin</span>
            </Link>
          )}
          <Link
            to={user ? "/profile" : "/auth"}
            className="hidden h-10 items-center gap-2 rounded-full px-3 text-sm font-medium text-foreground hover:bg-surface sm:flex"
          >
            <User className="h-4 w-4" />
            <span className="hidden lg:inline">{user ? "Account" : "Sign in"}</span>
          </Link>
          <Link to="/cart" className="relative flex h-10 w-10 items-center justify-center rounded-full hover:bg-surface">
            <ShoppingCart className="h-5 w-5" />
            {count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-bold text-primary-foreground">
                {count}
              </span>
            )}
          </Link>
          <button onClick={() => setOpen((v) => !v)} className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-surface lg:hidden">
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t bg-background lg:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-4 sm:px-6">
            <form onSubmit={submit} className="md:hidden">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search products..."
                  className="w-full rounded-full border bg-surface py-2 pl-10 pr-4 text-sm outline-none focus:border-primary"
                />
              </div>
            </form>
            <Link to="/" className="rounded-lg px-3 py-2 text-sm hover:bg-surface">Home</Link>
            <Link to="/products" className="rounded-lg px-3 py-2 text-sm hover:bg-surface">Shop all</Link>
            <Link to={user ? "/profile" : "/auth"} className="rounded-lg px-3 py-2 text-sm hover:bg-surface">{user ? "My Account" : "Sign in"}</Link>
          </div>
        </div>
      )}
    </header>
  );
}
