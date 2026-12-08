"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

import { Reveal, Stagger, StaggerItem, ParallaxImage } from "@/components/motion";
import { ProductCard } from "@/components/product-card";
import { categories } from "@/data/categories";
import { featuredProducts, collections, getCollectionProducts } from "@/data/products";

export default function Home() {
  useEffect(() => { document.title = "VELMORA — Considered Living"; }, []);
  const featured = featuredProducts();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:items-center lg:py-24">
          <div className="flex flex-col gap-6">
            <Reveal>
              <span className="w-fit rounded-full border border-[var(--border)] px-3 py-1 text-xs uppercase tracking-widest text-[var(--muted)]">VELMORA</span>
            </Reveal>
            <Reveal delay={0.1}>
              <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                Objects for a more intentional life.
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="max-w-lg text-lg text-[var(--muted)]">
                A curated destination for considered living — furniture, lighting, decor and textiles shaped by restraint, proportion and material honesty.
              </p>
            </Reveal>
            <div className="flex flex-wrap gap-3">
              <Link href="/shop" style={{ backgroundColor: '#183d32', color: '#ffffff' }} className="rounded-full px-6 py-3 text-sm font-semibold hover:opacity-90 transition shadow-sm">Explore Collection</Link>
              <Link href="/about" style={{ color: 'var(--foreground)', borderColor: 'var(--border)' }} className="rounded-full border px-6 py-3 text-sm font-medium hover:bg-[var(--surface-2)] transition">Our Philosophy</Link>
            </div>
          </div>
          <Reveal delay={0.15}>
            <ParallaxImage src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=1400&q=80" alt="VELMORA living space" className="aspect-[4/5] w-full rounded-3xl" />
          </Reveal>
        </div>
      </section>

      {/* Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <Reveal>
          <div className="mb-10 flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">Shop by room</p>
              <h2 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">Curated Categories</h2>
            </div>
            <Link href="/shop" className="text-sm text-[var(--muted)] hover:text-[var(--foreground)]">View all</Link>
          </div>
        </Reveal>
        <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c) => (
            <StaggerItem key={c.slug}>
              <Link href={`/categories/${c.slug}`} className="group block overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={c.image} alt={c.name} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width:768px) 50vw, 25vw" />
                </div>
                <div className="p-4">
                  <p className="font-medium">{c.name}</p>
                  <p className="text-xs text-[var(--muted)]">{c.description}</p>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Featured products */}
      <section className="border-y border-[var(--border)] bg-[var(--surface-2)]/40">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <Reveal>
            <div className="mb-10 flex items-end justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">Featured</p>
                <h2 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">Signature Pieces</h2>
              </div>
            </div>
          </Reveal>
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => (
              <StaggerItem key={p.slug}><ProductCard product={p} /></StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Collections */}
      {collections.map((col, idx) => {
        const prods = getCollectionProducts(col.slug).slice(0, 3);
        if (!prods.length) return null;
        return (
          <section key={col.slug} className={`mx-auto max-w-7xl px-4 py-20 sm:px-6 ${idx % 2 ? "" : ""}`}>
            <Reveal>
              <div className="mb-10 flex items-end justify-between">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">Collection</p>
                  <h2 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">{col.name}</h2>
                  <p className="mt-2 text-sm text-[var(--muted)]">{col.description}</p>
                </div>
                <Link href={`/collections/${col.slug}`} className="text-sm text-[var(--muted)] hover:text-[var(--foreground)]">View all →</Link>
              </div>
            </Reveal>
            <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {prods.map((p) => <StaggerItem key={p.slug}><ProductCard product={p} /></StaggerItem>)}
            </Stagger>
          </section>
        );
      })}

      {/* Philosophy */}
      <section className="border-y border-[var(--border)] bg-[var(--accent)] text-[var(--accent-foreground)]">
        <div className="mx-auto max-w-5xl px-4 py-24 text-center sm:px-6">
          <Reveal>
            <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">Designed with intention.</h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mx-auto mt-6 max-w-2xl text-lg opacity-80">
              Every piece is considered — for proportion, material and the quiet way it lives in your home. We make fewer, better things.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight">Join the VELMORA list</h2>
          <p className="mt-3 text-sm text-[var(--muted)]">New pieces, quiet launches and stories from the studio.</p>
          {subscribed ? (
            <p className="mt-6 text-sm text-[var(--muted)]">Thank you — you’re on the list. (Demo: no email is sent.)</p>
          ) : (
            <form className="mx-auto mt-6 flex max-w-md gap-2" onSubmit={(e) => { e.preventDefault(); if (email.trim()) setSubscribed(true); }}>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email" aria-label="Email address" className="flex-1 rounded-full border border-[var(--border)] bg-[var(--surface)] px-4 py-2.5 text-sm outline-none focus:border-[var(--accent)]" />
              <button type="submit" style={{ backgroundColor: '#183d32', color: '#ffffff' }} className="rounded-full px-5 py-2.5 text-sm font-medium hover:opacity-90 transition">Subscribe</button>
            </form>
          )}
        </Reveal>
      </section>
    </div>
  );
}
