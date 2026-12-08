import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { collections, getCollectionProducts } from "@/data/products";
import { ProductCard } from "@/components/product-card";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const col = collections.find((c) => c.slug === slug);
  return { title: col ? `${col.name} — VELMORA` : "Collection — VELMORA" };
}

export default async function Collection({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const col = collections.find((c) => c.slug === slug);
  if (!col) return notFound();
  const list = getCollectionProducts(slug);
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">{col.name}</h1>
      <p className="mt-2 text-sm text-[var(--muted)]">{col.description}</p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {list.map((p) => <ProductCard key={p.slug} product={p} />)}
      </div>
    </div>
  );
}
