"use client";
import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag } from "lucide-react";
import { useStore } from "@/lib/store";
import { TiltCard, Magnetic } from "@/components/motion";
import type { Product } from "@/data/products";

export function ProductCard({ product }: { product: Product }) {
  const { toggleWishlist, wishlist, addToCart } = useStore();
  const wished = wishlist.includes(product.slug);
  return (
    <TiltCard className="group">
      <div className="relative overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-shadow hover:shadow-[var(--shadow)]">
        <Link href={`/products/${product.slug}`} className="block">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--surface-2)]">
            <Image src={product.images[0]} alt={product.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width:768px) 50vw, 25vw" />
            {product.new && <span style={{ backgroundColor: '#183d32', color: '#ffffff' }} className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[10px] uppercase tracking-widest">New</span>}
          </div>
        </Link>
        <button onClick={() => toggleWishlist(product.slug)} aria-label={wished ? "Remove from wishlist" : "Add to wishlist"} aria-pressed={wished} className="absolute right-3 top-3 rounded-full bg-[var(--surface)]/80 p-2 backdrop-blur transition hover:scale-110">
          <Heart className={`h-4 w-4 ${wished ? "fill-[var(--accent-3)] text-[var(--accent-3)]" : "text-[var(--muted)]"}`} />
        </button>
        <div className="p-4">
          <p className="text-xs uppercase tracking-widest text-[var(--muted)]">{product.category}</p>
          <Link href={`/products/${product.slug}`} className="mt-1 block font-medium text-[var(--foreground)]">{product.name}</Link>
          <div className="mt-2 flex items-center justify-between">
            <p className="text-sm text-[var(--muted)]">
              ${product.price}
              {product.compareAt && <span className="ml-2 text-xs line-through opacity-60">${product.compareAt}</span>}
            </p>
            <Magnetic>
              <button onClick={() => addToCart(product)} aria-label="Add to cart" className="rounded-full border border-[var(--border)] p-2 transition hover:bg-[#183d32] hover:text-white">
                <ShoppingBag className="h-4 w-4" />
              </button>
            </Magnetic>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}
