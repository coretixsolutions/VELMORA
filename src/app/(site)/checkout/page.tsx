"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useStore } from "@/lib/store";

export default function Checkout() {
  useEffect(() => { document.title = "Checkout — VELMORA"; }, []);
  const { cart, cartTotal, clearCart, placeOrder, ready } = useStore();
  const router = useRouter();
  const [done, setDone] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", address: "", city: "", zip: "", card: "" });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitting(true);
    const id = placeOrder([...cart], cartTotal);
    setDone(true);
    setTimeout(() => { clearCart(); router.push(`/checkout/confirmation?order=${id}`); }, 600);
  };
  if (!ready) return <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6"><p className="text-[var(--muted)]">Loading…</p></div>;
  if (cart.length === 0 && !done) return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center">
      <h1 className="text-3xl font-semibold tracking-tight">Nothing to checkout</h1>
      <p className="mt-3 text-[var(--muted)]">Your cart is empty.</p>
    </div>
  );
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">Checkout</h1>
      <p className="mt-1 text-xs text-[var(--muted)]">Simulated — no real payment is processed.</p>
      <form onSubmit={submit} className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <h2 className="text-lg font-semibold">Delivery</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {(["name", "email", "address", "city", "zip"] as const).map((f) => (
                <label key={f} className={f === "address" ? "sm:col-span-2" : ""}>
                  <span className="text-xs uppercase tracking-widest text-[var(--muted)]">{f}</span>
                  <input required value={(form as Record<string, string>)[f]} onChange={(e) => setForm({ ...form, [f]: e.target.value })} className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]" />
                </label>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <h2 className="text-lg font-semibold">Payment (simulated)</h2>
            <label className="mt-4 block">
              <span className="text-xs uppercase tracking-widest text-[var(--muted)]">Card number</span>
              <input required value={form.card} onChange={(e) => setForm({ ...form, card: e.target.value })} placeholder="4242 4242 4242 4242" className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]" />
            </label>
            <p className="mt-3 text-xs text-[var(--muted)]">Demo only. No charge is made.</p>
          </div>
          <button type="submit" disabled={submitting} style={{ backgroundColor: '#183d32', color: '#ffffff' }} className="w-full rounded-full px-6 py-3 text-sm font-semibold hover:opacity-90 transition disabled:opacity-60">{submitting ? "Placing order…" : "Place Order"}</button>
        </div>
        <aside className="h-fit rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="text-lg font-semibold">Order Summary</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {cart.map((i) => <li key={i.slug + (i.variant || "")} className="flex justify-between"><span>{i.name} × {i.qty}</span><span>${(i.price * i.qty).toFixed(2)}</span></li>)}
          </ul>
          <div className="mt-4 flex justify-between border-t border-[var(--border)] pt-3 font-medium"><span>Total</span><span>${cartTotal.toFixed(2)}</span></div>
        </aside>
      </form>
    </div>
  );
}
