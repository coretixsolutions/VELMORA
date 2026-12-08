"use client";
import { useState, useEffect } from "react";
import { Reveal } from "@/components/motion";

const faqs = [
  { q: "Do you ship internationally?", a: "Yes — we ship to most countries. Rates and times are calculated at checkout (simulated in this demo)." },
  { q: "What is your returns policy?", a: "30 days for unused items in original packaging. See Shipping & Returns for details." },
  { q: "Are products in stock?", a: "Stock status is shown on each product page. Most pieces ship within 1–2 weeks." },
  { q: "Can I see pieces in person?", a: "This is a portfolio demonstration; no physical showroom exists." },
  { q: "Is payment real?", a: "No. Checkout is fully simulated — no charges are made and no data is collected." },
  { q: "How do I care for my pieces?", a: "Care notes are included with each product; general guidance is on the product page." },
];

export default function Faq() {
  useEffect(() => { document.title = "FAQ — VELMORA"; }, []);
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">FAQ</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">Frequently asked questions</h1>
      </Reveal>
      <div className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
        {faqs.map((f, i) => (
          <div key={i}>
            <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between py-5 text-left">
              <span className="font-medium">{f.q}</span>
              <span className="text-[var(--muted)]">{open === i ? "−" : "+"}</span>
            </button>
            {open === i && <p className="pb-5 text-sm text-[var(--muted)] leading-relaxed">{f.a}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}