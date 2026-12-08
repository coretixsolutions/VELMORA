import Link from "next/link";
import { Header, Footer } from "@/components/shell";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main id="main" className="flex flex-1 items-center justify-center">
        <div className="mx-auto max-w-2xl px-4 py-28 text-center">
          <p className="text-xs uppercase tracking-widest text-[var(--muted)]">404</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight">This page does not exist.</h1>
          <p className="mt-4 text-[var(--muted)]">The piece you’re looking for may have been moved.</p>
          <Link href="/" style={{ backgroundColor: '#183d32', color: '#ffffff' }} className="mt-8 inline-block rounded-full px-6 py-3 text-sm font-semibold hover:opacity-90 transition">Return home</Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}