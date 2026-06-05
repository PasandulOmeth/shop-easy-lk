import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Mail, MapPin, Phone, Store, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-20 border-t bg-surface">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2 font-bold">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Store className="h-5 w-5" />
            </span>
            <span className="text-lg">ShopEase</span>
          </div>
          <p className="mt-3 text-sm text-muted-foreground">
            Sri Lanka's friendly online store. Trusted products, fast island-wide delivery, easy returns.
          </p>
          <div className="mt-4 flex gap-3 text-muted-foreground">
            <a href="#" className="hover:text-primary"><Facebook className="h-5 w-5" /></a>
            <a href="#" className="hover:text-primary"><Instagram className="h-5 w-5" /></a>
            <a href="#" className="hover:text-primary"><Twitter className="h-5 w-5" /></a>
          </div>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold">Shop</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/products" className="hover:text-foreground">All products</Link></li>
            <li><Link to="/products" search={{ category: "electronics" } as never} className="hover:text-foreground">Electronics</Link></li>
            <li><Link to="/products" search={{ category: "fashion" } as never} className="hover:text-foreground">Fashion</Link></li>
            <li><Link to="/products" search={{ category: "home-living" } as never} className="hover:text-foreground">Home & Living</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold">Help</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/cart" className="hover:text-foreground">Cart</Link></li>
            <li><Link to="/profile" className="hover:text-foreground">Order tracking</Link></li>
            <li><a href="#" className="hover:text-foreground">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-foreground">FAQ</a></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-sm font-semibold">Contact</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Colombo 03, Sri Lanka</li>
            <li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +94 11 234 5678</li>
            <li className="flex items-center gap-2"><Mail className="h-4 w-4" /> hello@shopease.lk</li>
          </ul>
        </div>
      </div>
      <div className="border-t">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-muted-foreground sm:flex-row sm:px-6 lg:px-8">
          <span>© {new Date().getFullYear()} ShopEase. All rights reserved.</span>
          <span>Prices in Sri Lankan Rupees (LKR)</span>
        </div>
      </div>
    </footer>
  );
}
