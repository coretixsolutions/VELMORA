"use client";
import { useEffect } from "react";
import { ProductCard } from "@/components/product-card";
import { useStore } from "@/lib/store";
import { getProduct } from "@/data/products";

export default function Wishlist() {
  useEffect(() => { document.title = "Wishlist — VELMORA"; }, []);
  const { wishlist, ready } = useStore();
  const items = wishlist.map((s) => getProduct(s)).filter(Boolean) as NonNullable<ReturnType<typeof getProduct>>[];
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Wishlist</h1>
      {!ready ? <p className="mt-6 text-[var(--muted)]">Loading…</p> : items.length === 0 ? <p className="mt-6 text-[var(--muted)]">Nothing saved yet.</p> : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
      )}
    </div>
  );
}
