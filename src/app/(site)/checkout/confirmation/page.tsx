"use client";
import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useStore } from "@/lib/store";

function ConfirmationInner() {
  useEffect(() => { document.title = "Order Confirmation — VELMORA"; }, []);
  const sp = useSearchParams();
  const id = sp.get("order");
  const { orders } = useStore();
  const order = id ? orders.find((o) => o.id === id) : orders[0];
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <h1 className="text-4xl font-semibold tracking-tight">Thank you.</h1>
      <p className="mt-4 text-[var(--muted)]">Your order has been placed (simulated). No payment was processed.</p>
      {order && (
        <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 text-left">
          <p className="text-xs uppercase tracking-widest text-[var(--muted)]">Order reference</p>
          <p className="mt-1 font-mono text-lg">{order.id}</p>
          <p className="mt-3 text-sm text-[var(--muted)]">{order.items.length} item(s) · ${order.total.toFixed(2)}</p>
        </div>
      )}
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/account" className="rounded-full border border-[var(--border)] px-6 py-3 text-sm font-medium hover:bg-[var(--surface-2)]">View account</Link>
        <Link href="/shop" style={{ backgroundColor: '#183d32', color: '#ffffff' }} className="rounded-full px-6 py-3 text-sm font-semibold hover:opacity-90 transition">Continue shopping</Link>
      </div>
    </div>
  );
}

export default function Confirmation() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-2xl px-4 py-24 text-center">Loading…</div>}>
      <ConfirmationInner />
    </Suspense>
  );
}