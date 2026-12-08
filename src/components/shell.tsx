"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { ShoppingBag, Heart, Search, Menu, X, Sun, Moon, Leaf } from "lucide-react";
import { useStore } from "@/lib/store";
import { useTheme } from "@/components/theme-provider";

const nav = [
  { href: "/shop", label: "Shop" },
  { href: "/collections", label: "Collections" },
  { href: "/about", label: "About" },
  { href: "/journal", label: "Journal" },
  { href: "/account", label: "Account" },
];

export function Header() {
  const { cartCount, wishlist } = useStore();
  const { theme, setTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const menuId = "mobile-nav";
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-[var(--background)]/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="text-lg font-semibold tracking-[0.18em]">VELMORA</Link>
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {nav.map((n) => <Link key={n.href} href={n.href} className="text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors">{n.label}</Link>)}
        </nav>
        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-1 sm:flex" aria-label="Theme">
            <button aria-label="Ivory theme" aria-pressed={theme==="ivory"} onClick={() => setTheme("ivory")} className={`rounded-full p-2 ${theme==="ivory"?"bg-[var(--surface-2)]":""}`}><Sun className="h-4 w-4" /></button>
            <button aria-label="Forest theme" aria-pressed={theme==="forest"} onClick={() => setTheme("forest")} className={`rounded-full p-2 ${theme==="forest"?"bg-[var(--surface-2)]":""}`}><Moon className="h-4 w-4" /></button>
            <button aria-label="Stone theme" aria-pressed={theme==="stone"} onClick={() => setTheme("stone")} className={`rounded-full p-2 ${theme==="stone"?"bg-[var(--surface-2)]":""}`}><Leaf className="h-4 w-4" /></button>
          </div>
          <Link href="/search" aria-label="Search" className="p-2 text-[var(--muted)] hover:text-[var(--foreground)]"><Search className="h-4 w-4" /></Link>
          <Link href="/wishlist" aria-label="Wishlist" className="relative p-2 text-[var(--muted)] hover:text-[var(--foreground)]">
            <Heart className="h-4 w-4" />
            {wishlist.length > 0 && <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--accent-2)] text-[10px] text-white">{wishlist.length}</span>}
          </Link>
          <Link href="/cart" aria-label="Cart" className="relative p-2 text-[var(--muted)] hover:text-[var(--foreground)]">
            <ShoppingBag className="h-4 w-4" />
            {cartCount > 0 && <span style={{ backgroundColor: '#183d32', color: '#ffffff' }} className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full text-[10px]">{cartCount}</span>}
          </Link>
          <button className="p-2 md:hidden" aria-label="Menu" aria-expanded={open} aria-controls={menuId} onClick={() => setOpen((v) => !v)}>{open ? <X className="h-5 w-5"/> : <Menu className="h-5 w-5"/>}</button>
        </div>
      </div>
      {open && (
        <div id={menuId} className="border-t border-[var(--border)] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {nav.map((n) => <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="text-sm text-[var(--muted)]">{n.label}</Link>)}
            <div className="flex gap-2 pt-2">
              <button onClick={() => setTheme("ivory")} className="rounded border border-[var(--border)] px-3 py-1 text-xs">Ivory</button>
              <button onClick={() => setTheme("forest")} className="rounded border border-[var(--border)] px-3 py-1 text-xs">Forest</button>
              <button onClick={() => setTheme("stone")} className="rounded border border-[var(--border)] px-3 py-1 text-xs">Stone</button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface-2)]/40">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <p className="text-lg font-semibold tracking-[0.18em]">VELMORA</p>
          <p className="mt-3 text-sm text-[var(--muted)] max-w-xs">A curated destination for considered living. Objects for the everyday extraordinary.</p>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">Shop</p>
          <ul className="space-y-2 text-sm text-[var(--muted)]">
            <li><Link href="/shop" className="hover:text-[var(--foreground)]">All Products</Link></li>
            <li><Link href="/collections" className="hover:text-[var(--foreground)]">Collections</Link></li>
            <li><Link href="/wishlist" className="hover:text-[var(--foreground)]">Wishlist</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">Company</p>
          <ul className="space-y-2 text-sm text-[var(--muted)]">
            <li><Link href="/about" className="hover:text-[var(--foreground)]">About</Link></li>
            <li><Link href="/journal" className="hover:text-[var(--foreground)]">Journal</Link></li>
            <li><Link href="/contact" className="hover:text-[var(--foreground)]">Contact</Link></li>
            <li><Link href="/faq" className="hover:text-[var(--foreground)]">FAQ</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">Policies</p>
          <ul className="space-y-2 text-sm text-[var(--muted)]">
            <li><Link href="/shipping" className="hover:text-[var(--foreground)]">Shipping & Returns</Link></li>
            <li><Link href="/privacy" className="hover:text-[var(--foreground)]">Privacy</Link></li>
            <li><Link href="/terms" className="hover:text-[var(--foreground)]">Terms</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[var(--border)] px-4 py-5 text-center text-xs text-[var(--muted)]">© 2026 VELMORA by Coretix Solutions. Portfolio demonstration — fictional products, no real transactions.</div>
    </footer>
  );
}
