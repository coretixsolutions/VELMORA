"use client";
import { createContext, useContext, useEffect, useState, ReactNode, useCallback, useMemo } from "react";
import type { Product } from "@/data/products";

export type CartItem = { slug: string; name: string; price: number; image: string; qty: number; variant?: string };
export type Order = { id: string; date: string; items: CartItem[]; total: number };

type Store = {
  cart: CartItem[];
  wishlist: string[];
  orders: Order[];
  recentlyViewed: string[];
  ready: boolean;
  addToCart: (p: Product, qty?: number, variant?: string) => void;
  removeFromCart: (slug: string, variant?: string) => void;
  updateQty: (slug: string, qty: number, variant?: string) => void;
  clearCart: () => void;
  toggleWishlist: (slug: string) => void;
  addRecentlyViewed: (slug: string) => void;
  placeOrder: (items: CartItem[], total: number) => string;
  cartCount: number;
  cartTotal: number;
};

const Ctx = createContext<Store>(null as unknown as Store);
const key = (slug: string, variant?: string) => `${slug}__${variant || ""}`;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setCart(JSON.parse(localStorage.getItem("velmora-cart") || "[]"));
      setWishlist(JSON.parse(localStorage.getItem("velmora-wishlist") || "[]"));
      setOrders(JSON.parse(localStorage.getItem("velmora-orders") || "[]"));
      setRecentlyViewed(JSON.parse(localStorage.getItem("velmora-recent") || "[]"));
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => { if (ready) localStorage.setItem("velmora-cart", JSON.stringify(cart)); }, [cart, ready]);
  useEffect(() => { if (ready) localStorage.setItem("velmora-wishlist", JSON.stringify(wishlist)); }, [wishlist, ready]);
  useEffect(() => { if (ready) localStorage.setItem("velmora-orders", JSON.stringify(orders)); }, [orders, ready]);
  useEffect(() => { if (ready) localStorage.setItem("velmora-recent", JSON.stringify(recentlyViewed)); }, [recentlyViewed, ready]);

  const addToCart = useCallback((p: Product, qty = 1, variant?: string) => {
    setCart((prev) => {
      const k = key(p.slug, variant);
      const found = prev.find((i) => key(i.slug, i.variant) === k);
      if (found) return prev.map((i) => key(i.slug, i.variant) === k ? { ...i, qty: i.qty + qty } : i);
      return [...prev, { slug: p.slug, name: p.name, price: p.price, image: p.images[0], qty, variant }];
    });
  }, []);
  const removeFromCart = useCallback((slug: string, variant?: string) => setCart((p) => p.filter((i) => key(i.slug, i.variant) !== key(slug, variant))), []);
  const updateQty = useCallback((slug: string, qty: number, variant?: string) => setCart((p) => p.map((i) => key(i.slug, i.variant) === key(slug, variant) ? { ...i, qty: Math.max(1, qty) } : i)), []);
  const clearCart = useCallback(() => setCart([]), []);
  const toggleWishlist = useCallback((slug: string) => setWishlist((p) => p.includes(slug) ? p.filter((s) => s !== slug) : [...p, slug]), []);
  const addRecentlyViewed = useCallback((slug: string) => setRecentlyViewed((prev) => {
    const next = [slug, ...prev.filter((s) => s !== slug)].slice(0, 12);
    return next.length === prev.length && next.every((s, i) => s === prev[i]) ? prev : next;
  }), []);
  const placeOrder = useCallback((items: CartItem[], total: number) => {
    const id = "VM-" + Math.random().toString(36).slice(2, 8).toUpperCase();
    setOrders((prev) => [{ id, date: new Date().toISOString(), items, total }, ...prev]);
    return id;
  }, []);
  const cartCount = useMemo(() => cart.reduce((n, i) => n + i.qty, 0), [cart]);
  const cartTotal = useMemo(() => cart.reduce((n, i) => n + i.qty * i.price, 0), [cart]);

  return <Ctx.Provider value={{ cart, wishlist, orders, recentlyViewed, ready, addToCart, removeFromCart, updateQty, clearCart, toggleWishlist, addRecentlyViewed, placeOrder, cartCount, cartTotal }}>{children}</Ctx.Provider>;
}
export const useStore = () => useContext(Ctx);