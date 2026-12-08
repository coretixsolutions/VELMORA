"use client";
import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Trash2 } from "lucide-react";
import { useStore } from "@/lib/store";

export default function Cart() {
  useEffect(() => { document.title = "Cart — VELMORA"; }, []);
  const { cart, removeFromCart, updateQty, cartTotal, ready } = useStore();
  if (!ready) return <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6"><p className="text-[var(--muted)]">Loading…</p></div>;
  if (cart.length === 0) return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="text-3xl font-semibold tracking-tight">Your cart is empty</h1>
      <p className="mt-3 text-[var(--muted)]">Discover considered pieces for your home.</p>
      <Link href="/shop" style={{ backgroundColor: '#183d32', color: '#ffffff' }} className="mt-6 inline-block rounded-full px-6 py-3 text-sm font-semibold hover:opacity-90 transition">Continue shopping</Link>
    </div>
  );
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Cart</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <ul className="space-y-4">
          {cart.map((item) => (
            <li key={item.slug + (item.variant || "")} className="flex gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4">
              <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-lg bg-[var(--surface-2)]"><Image src={item.image} alt={item.name} fill className="object-cover" sizes="96px"/></div>
              <div className="flex flex-1 flex-col justify-between">
                <div>
                  <p className="font-medium">{item.name}</p>
                  {item.variant && <p className="text-xs text-[var(--muted)]">{item.variant}</p>}
                </div>
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center rounded-full border border-[var(--border)]">
                    <button onClick={() => updateQty(item.slug, item.qty - 1, item.variant)} className="px-3 py-1">−</button>
                    <span className="w-8 text-center text-sm">{item.qty}</span>
                    <button onClick={() => updateQty(item.slug, item.qty + 1, item.variant)} className="px-3 py-1">+</button>
                  </div>
                  <p className="text-sm font-medium">${(item.price * item.qty).toFixed(2)}</p>
                </div>
              </div>
              <button onClick={() => removeFromCart(item.slug, item.variant)} aria-label="Remove" className="self-start p-2 text-[var(--muted)] hover:text-red-500"><Trash2 className="h-4 w-4"/></button>
            </li>
          ))}
        </ul>
        <aside className="h-fit rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="text-lg font-semibold">Summary</h2>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-[var(--muted)]">Subtotal</span><span>${cartTotal.toFixed(2)}</span></div>
            <div className="flex justify-between"><span className="text-[var(--muted)]">Shipping</span><span>Complimentary</span></div>
            <div className="flex justify-between border-t border-[var(--border)] pt-2 font-medium"><span>Total</span><span>${cartTotal.toFixed(2)}</span></div>
          </div>
          <Link href="/checkout" style={{ backgroundColor: '#183d32', color: '#ffffff' }} className="mt-6 block rounded-full px-6 py-3 text-center text-sm font-medium hover:opacity-90 transition">Checkout</Link>
        </aside>
      </div>
    </div>
  );
}
