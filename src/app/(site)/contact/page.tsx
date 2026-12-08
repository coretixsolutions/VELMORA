"use client";
import { useState, useEffect } from "react";
import { Reveal } from "@/components/motion";

export default function Contact() {
  useEffect(() => { document.title = "Contact — VELMORA"; }, []);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">Contact</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">Get in touch</h1>
        <p className="mt-3 text-[var(--muted)]">Questions about a piece, a project, or the studio? Send a note.</p>
      </Reveal>
      {sent ? (
        <div className="mt-10 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
          <p className="text-lg font-medium">Thank you.</p>
          <p className="mt-2 text-sm text-[var(--muted)]">We’ll be in touch shortly. (Demo form — no message is sent.)</p>
        </div>
      ) : (
        <form
          className="mt-10 space-y-5"
          onSubmit={(e) => { e.preventDefault(); setSent(true); }}
        >
          {(["name", "email"] as const).map((f) => (
            <label key={f} className="block">
              <span className="text-xs uppercase tracking-widest text-[var(--muted)]">{f}</span>
              <input required value={(form as Record<string, string>)[f]} onChange={(e) => setForm({ ...form, [f]: e.target.value })} className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]" />
            </label>
          ))}
          <label className="block">
            <span className="text-xs uppercase tracking-widest text-[var(--muted)]">Message</span>
            <textarea required rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="mt-1 w-full rounded-lg border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-sm outline-none focus:border-[var(--accent)]" />
          </label>
          <button type="submit" style={{ backgroundColor: '#183d32', color: '#ffffff' }} className="rounded-full px-6 py-3 text-sm font-semibold hover:opacity-90 transition">Send message</button>
        </form>
      )}
      <div className="mt-12 grid gap-6 sm:grid-cols-3 text-sm text-[var(--muted)]">
        <div><p className="font-medium text-[var(--foreground)]">Studio</p><p>Coretix Solutions</p></div>
        <div><p className="font-medium text-[var(--foreground)]">Email</p><p>hello@velmora.studio</p></div>
        <div><p className="font-medium text-[var(--foreground)]">Hours</p><p>Mon–Fri, 9–5</p></div>
      </div>
    </div>
  );
}