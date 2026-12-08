import type { Metadata } from "next";
import { Reveal } from "@/components/motion";

export const metadata: Metadata = { title: "Privacy — VELMORA" };

export default function Privacy() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">Policies</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">Privacy</h1>
      </Reveal>
      <div className="mt-8 space-y-5 text-[var(--muted)] leading-relaxed text-sm">
        <p>VELMORA is a portfolio demonstration. We do not collect, store or process real customer data. Forms on this site are simulated and submit nothing.</p>
        <p>Local storage is used only to persist demo preferences (theme, cart, wishlist, orders) on your device.</p>
        <p>No analytics, tracking or third-party scripts are loaded.</p>
      </div>
    </div>
  );
}