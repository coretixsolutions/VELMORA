"use client";
import { use, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Heart, Minus, Plus, Truck, RotateCcw, Shield, X, ZoomIn } from "lucide-react";
import { getProduct, products } from "@/data/products";
import { useStore } from "@/lib/store";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/motion";

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const product = getProduct(slug);
  const { addToCart, toggleWishlist, wishlist, addRecentlyViewed } = useStore();
  const [active, setActive] = useState(0);
  const [qty, setQty] = useState(1);
  const [variant, setVariant] = useState<string | undefined>(product?.variants?.options[0]);
  const [zoom, setZoom] = useState(false);

  useEffect(() => {
    if (product) {
      document.title = `${product.name} — VELMORA`;
      addRecentlyViewed(product.slug);
    }
  }, [product, addRecentlyViewed]);
  useEffect(() => {
    if (!zoom) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setZoom(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoom]);

  if (!product) return notFound();
  const wished = wishlist.includes(product.slug);
  const related = products.filter((p) => p.category === product.category && p.slug !== product.slug).slice(0, 4);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <p className="text-xs text-[var(--muted)]"><Link href="/shop" className="hover:underline">Shop</Link> / <Link href={`/categories/${product.category}`} className="hover:underline capitalize">{product.category}</Link> / {product.name}</p>
      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div>
          <button onClick={() => setZoom(true)} className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[var(--surface-2)]">
            <Image src={product.images[active]} alt={product.name} fill className="object-cover transition-transform duration-500 group-hover:scale-105" priority sizes="(max-width:1024px) 100vw, 50vw" />
            <span className="absolute bottom-3 right-3 rounded-full bg-[var(--surface)]/80 p-2 backdrop-blur"><ZoomIn className="h-4 w-4" /></span>
          </button>
          {product.images.length > 1 && (
            <div className="mt-3 flex gap-3">
              {product.images.map((img, i) => (
                <button key={i} onClick={() => setActive(i)} aria-label={`View image ${i + 1}`} aria-current={i === active} className={`relative h-20 w-20 overflow-hidden rounded-lg border ${i === active ? "border-[var(--accent)]" : "border-[var(--border)]"}`}>
                  <Image src={img} alt="" fill className="object-cover" sizes="80px" />
                </button>
              ))}
            </div>
          )}
        </div>
        <div>
          <p className="text-xs uppercase tracking-widest text-[var(--muted)]">{product.category}</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight">{product.name}</h1>
          <p className="mt-3 text-xl text-[var(--muted)]">${product.price} {product.compareAt && <span className="ml-2 text-base line-through opacity-60">${product.compareAt}</span>}</p>
          <p className="mt-6 text-[var(--muted)] leading-relaxed">{product.description}</p>
          <p className="mt-3 text-sm italic text-[var(--muted)]">“{product.story}”</p>

          {product.variants && (
            <div className="mt-6">
              <p className="mb-2 text-sm font-medium">{product.variants.name}</p>
              <div className="flex gap-2">
                {product.variants.options.map((o) => (
                  <button key={o} onClick={() => setVariant(o)} style={variant === o ? { backgroundColor: '#183d32', color: '#ffffff', borderColor: '#183d32' } : {}} className={`rounded-full px-4 py-2 text-sm border ${variant === o ? "" : "border-[var(--border)]"}`}>{o}</button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-6 flex items-center gap-4">
            <div className="inline-flex items-center rounded-full border border-[var(--border)]">
              <button aria-label="Decrease" onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3"><Minus className="h-4 w-4"/></button>
              <span className="w-8 text-center text-sm">{qty}</span>
              <button aria-label="Increase" onClick={() => setQty((q) => q + 1)} className="p-3"><Plus className="h-4 w-4"/></button>
            </div>
            <button onClick={() => addToCart(product, qty, variant)} style={{ backgroundColor: '#183d32', color: '#ffffff' }} className="flex-1 rounded-full px-6 py-3 text-sm font-semibold hover:opacity-90 transition">Add to Cart</button>
            <button onClick={() => toggleWishlist(product.slug)} aria-label="Wishlist" className="rounded-full border border-[var(--border)] p-3">
              <Heart className={`h-5 w-5 ${wished ? "fill-[var(--accent-3)] text-[var(--accent-3)]" : ""}`} />
            </button>
          </div>

          <div className="mt-8 space-y-4 border-t border-[var(--border)] pt-6 text-sm">
            <div><p className="font-medium">Materials</p><p className="text-[var(--muted)]">{product.materials.join(", ")}</p></div>
            <div><p className="font-medium">Dimensions</p><p className="text-[var(--muted)]">{product.dimensions}</p></div>
            <div className="flex flex-wrap gap-6 pt-2 text-xs text-[var(--muted)]">
              <span className="flex items-center gap-2"><Truck className="h-4 w-4"/>Complimentary delivery</span>
              <span className="flex items-center gap-2"><RotateCcw className="h-4 w-4"/>30-day returns</span>
              <span className="flex items-center gap-2"><Shield className="h-4 w-4"/>2-year warranty</span>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-20">
          <Reveal><h2 className="text-2xl font-semibold tracking-tight">You may also like</h2></Reveal>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => <ProductCard key={p.slug} product={p} />)}
          </div>
        </div>
      )}

      {zoom && (
        <div role="dialog" aria-modal="true" aria-label="Product image" className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-6" onClick={() => setZoom(false)}>
          <button className="absolute right-6 top-6 rounded-full bg-white/10 p-2 text-white" onClick={() => setZoom(false)} aria-label="Close"><X className="h-5 w-5" /></button>
          <div className="relative h-full w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
            <Image src={product.images[active]} alt={product.name} fill className="object-contain" sizes="100vw" />
          </div>
        </div>
      )}
    </div>
  );
}