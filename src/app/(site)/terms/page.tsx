import type { Metadata } from "next";
import { Reveal } from "@/components/motion";

export const metadata: Metadata = { title: "Terms — VELMORA" };

export default function Terms() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">Policies</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">Terms</h1>
      </Reveal>
      <div className="mt-8 space-y-5 text-[var(--muted)] leading-relaxed text-sm">
        <p>VELMORA is a fictional brand created for portfolio demonstration. All products, prices and imagery are fictional.</p>
        <p>No real transactions occur. Checkout, accounts and order history are simulated locally in your browser.</p>
        <p>By using this demo you acknowledge it is provided as-is, without warranty.</p>
      </div>
    </div>
  );
}