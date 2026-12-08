"use client";
import { useState, useMemo, useEffect } from "react";

import { ProductCard } from "@/components/product-card";
import { products } from "@/data/products";
import { categories } from "@/data/categories";

export default function Shop() {
  useEffect(() => { document.title = "Shop — VELMORA"; }, []);
  const [cat, setCat] = useState("all");
  const [sort, setSort] = useState("featured");
  const [q, setQ] = useState("");
  const list = useMemo(() => {
    let l = products.filter((p) => (cat === "all" || p.category === cat) && (q === "" || p.name.toLowerCase().includes(q.toLowerCase())));
    if (sort === "price-asc") l = [...l].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") l = [...l].sort((a, b) => b.price - a.price);
    if (sort === "new") l = [...l].sort((a, b) => (b.new ? 1 : 0) - (a.new ? 1 : 0));
    return l;
  }, [cat, sort, q]);
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="text-4xl font-semibold tracking-tight">All Products</h1>
      <p className="mt-2 text-sm text-[var(--muted)]">{list.length} pieces</p>
      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search products…" className="w-full rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-sm outline-none focus:border-[var(--accent)] sm:w-64" />
        <div className="flex flex-wrap gap-2">
          <button onClick={() => setCat("all")} aria-pressed={cat === "all"} style={cat === "all" ? { backgroundColor: '#183d32', color: '#ffffff' } : {}} className={`rounded-full px-3 py-1.5 text-xs ${cat === "all" ? "" : "border border-[var(--border)]"}`}>All</button>
          {categories.map((c) => (
            <button key={c.slug} onClick={() => setCat(c.slug)} aria-pressed={cat === c.slug} style={cat === c.slug ? { backgroundColor: '#183d32', color: '#ffffff' } : {}} className={`rounded-full px-3 py-1.5 text-xs ${cat === c.slug ? "" : "border border-[var(--border)]"}`}>{c.name}</button>
          ))}
        </div>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-xs">
          <option value="featured">Featured</option>
          <option value="new">Newest</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
      {list.length === 0 && <p className="mt-16 text-center text-[var(--muted)]">No products found.</p>}
    </div>
  );
}
