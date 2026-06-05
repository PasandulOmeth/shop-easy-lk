export type CartItem = {
  id: string;
  slug: string;
  name: string;
  price: number;
  image_url: string | null;
  quantity: number;
  stock: number;
};

const KEY = "shopease_cart_v1";
const EVT = "shopease:cart";

export function getCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}

function save(items: CartItem[]) {
  localStorage.setItem(KEY, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent(EVT));
}

export function addToCart(item: Omit<CartItem, "quantity">, qty = 1) {
  const items = getCart();
  const existing = items.find((i) => i.id === item.id);
  if (existing) {
    existing.quantity = Math.min(existing.quantity + qty, item.stock);
  } else {
    items.push({ ...item, quantity: Math.min(qty, item.stock) });
  }
  save(items);
}

export function updateQty(id: string, qty: number) {
  const items = getCart().map((i) =>
    i.id === id ? { ...i, quantity: Math.max(1, Math.min(qty, i.stock)) } : i
  );
  save(items);
}

export function removeFromCart(id: string) {
  save(getCart().filter((i) => i.id !== id));
}

export function clearCart() {
  save([]);
}

export function cartCount(items?: CartItem[]) {
  return (items ?? getCart()).reduce((s, i) => s + i.quantity, 0);
}

export function cartSubtotal(items?: CartItem[]) {
  return (items ?? getCart()).reduce((s, i) => s + i.price * i.quantity, 0);
}

export const CART_EVENT = EVT;
