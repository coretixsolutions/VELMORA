import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Collections — VELMORA" };
import { collections } from "@/data/products";
export default function Collections() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Collections</h1>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((c) => (
          <Link key={c.slug} href={`/collections/${c.slug}`} className="group relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8">
            <p className="text-xs uppercase tracking-widest text-[var(--muted)]">Collection</p>
            <h2 className="mt-2 text-2xl font-semibold">{c.name}</h2>
            <p className="mt-2 text-sm text-[var(--muted)]">{c.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
