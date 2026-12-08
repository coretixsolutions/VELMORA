"use client";
import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useStore } from "@/lib/store";
import { getProduct } from "@/data/products";
import { Reveal } from "@/components/motion";

export default function Account() {
  useEffect(() => { document.title = "Account — VELMORA"; }, []);
  const { orders, recentlyViewed, wishlist, ready } = useStore();
  if (!ready) return <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6"><p className="text-[var(--muted)]">Loading…</p></div>;
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">Account</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">Demo Account</h1>
        <p className="mt-2 text-sm text-[var(--muted)]">Simulated customer area. No authentication or real data.</p>
      </Reveal>

      <section className="mt-10">
        <h2 className="text-xl font-semibold tracking-tight">Order history</h2>
        {orders.length === 0 ? (
          <p className="mt-3 text-sm text-[var(--muted)]">No orders yet. <Link href="/shop" className="underline">Start shopping</Link>.</p>
        ) : (
          <ul className="mt-4 space-y-4">
            {orders.map((o) => (
              <li key={o.id} className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <div className="flex items-center justify-between">
                  <p className="font-mono text-sm">{o.id}</p>
                  <p className="text-xs text-[var(--muted)]">{new Date(o.date).toLocaleDateString()}</p>
                </div>
                <ul className="mt-3 space-y-1 text-sm text-[var(--muted)]">
                  {o.items.map((i) => <li key={i.slug + (i.variant || "")}>{i.name} × {i.qty} — ${(i.price * i.qty).toFixed(2)}</li>)}
                </ul>
                <p className="mt-3 text-sm font-medium">Total ${o.total.toFixed(2)}</p>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">Recently viewed</h2>
        {recentlyViewed.length === 0 ? (
          <p className="mt-3 text-sm text-[var(--muted)]">Nothing viewed yet.</p>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {recentlyViewed.map((s) => {
              const p = getProduct(s);
              if (!p) return null;
              return (
                <Link key={s} href={`/products/${p.slug}`} className="group block overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
                  <div className="relative aspect-[4/5]">
                    <Image src={p.images[0]} alt={p.name} fill className="object-cover" sizes="25vw" />
                  </div>
                  <p className="p-3 text-sm font-medium">{p.name}</p>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <section className="mt-12">
        <h2 className="text-xl font-semibold tracking-tight">Wishlist ({wishlist.length})</h2>
        <p className="mt-2 text-sm text-[var(--muted)]"><Link href="/wishlist" className="underline">View wishlist</Link></p>
      </section>
    </div>
  );
}