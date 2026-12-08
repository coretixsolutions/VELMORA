import type { Metadata } from "next";
import { Reveal } from "@/components/motion";

export const metadata: Metadata = { title: "Shipping & Returns — VELMORA" };

export default function Shipping() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">Policies</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">Shipping & Returns</h1>
      </Reveal>
      <div className="mt-8 space-y-6 text-[var(--muted)] leading-relaxed">
        <section>
          <h2 className="text-lg font-semibold text-[var(--foreground)]">Shipping</h2>
          <p>Complimentary standard delivery on all orders. Most pieces ship within 1–2 weeks. White-glove delivery available for furniture.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-[var(--foreground)]">Returns</h2>
          <p>30-day returns on unused items in original packaging. Refunds issued to original payment method (simulated in this demo).</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-[var(--foreground)]">Damaged items</h2>
          <p>Contact us within 7 days of delivery with photos; we’ll arrange a replacement or refund.</p>
        </section>
        <section>
          <h2 className="text-lg font-semibold text-[var(--foreground)]">Demo note</h2>
          <p className="text-xs">VELMORA is a portfolio demonstration. No real shipping or returns occur.</p>
        </section>
      </div>
    </div>
  );
}