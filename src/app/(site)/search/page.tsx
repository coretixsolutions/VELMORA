"use client";
import { Suspense, useMemo, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { products } from "@/data/products";
import { ProductCard } from "@/components/product-card";

function SearchInner() {
  useEffect(() => { document.title = "Search — VELMORA"; }, []);
  const sp = useSearchParams();
  const router = useRouter();
  const qParam = sp.get("q") || "";
  const [q, setQ] = useState(qParam);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { setQ(qParam); }, [qParam]);
  const list = useMemo(() => q ? products.filter((p) => (p.name + " " + p.category + " " + p.description).toLowerCase().includes(q.toLowerCase())) : [], [q]);
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Search</h1>
      <form className="mt-6 flex max-w-md gap-2" onSubmit={(e) => { e.preventDefault(); router.push(`/search?q=${encodeURIComponent(q)}`); }}>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search pieces…" className="flex-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm outline-none focus:border-[var(--accent)]" />
        <button style={{ backgroundColor: '#183d32', color: '#ffffff' }} className="rounded-full px-5 py-2.5 text-sm font-semibold hover:opacity-90 transition">Search</button>
      </form>
      <p className="mt-4 text-sm text-[var(--muted)]">{q ? `${list.length} results for “${q}”` : "Enter a search term."}</p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
    </div>
  );
}

export default function Search() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">Loading…</div>}>
      <SearchInner />
    </Suspense>
  );
}