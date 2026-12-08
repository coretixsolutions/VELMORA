import type { Metadata } from "next";
import { Reveal, Stagger, StaggerItem, ParallaxImage } from "@/components/motion";

export const metadata: Metadata = { title: "About — VELMORA", description: "A studio for considered living." };

export default function About() {
  return (
    <div>
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:grid-cols-2 lg:gap-12 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">About VELMORA</p>
              <h1 className="mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">A studio for considered living.</h1>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 text-lg text-[var(--muted)] leading-relaxed">
                VELMORA is a curated destination for objects that earn their place in your home — furniture, lighting, decor and textiles shaped by restraint, proportion and material honesty.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="mt-4 text-[var(--muted)] leading-relaxed">
                We believe fewer, better things create calmer rooms and quieter lives. Every piece is selected for how it ages, how it feels, and how it lives alongside the rest.
              </p>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <ParallaxImage src="https://images.unsplash.com/photo-1618220179428-22790b461013?w=1400&q=80" alt="VELMORA studio" className="aspect-[4/5] w-full rounded-3xl" />
          </Reveal>
        </div>
      </section>

      <section className="border-y border-[var(--border)] bg-[var(--surface-2)]/40">
        <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
          <Reveal>
            <h2 className="text-3xl font-semibold tracking-tight">Our principles</h2>
          </Reveal>
          <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { t: "Material honesty", d: "We show what things are made of, and choose materials that improve with age." },
              { t: "Quiet proportion", d: "Scale and silhouette are tuned to live comfortably in real rooms." },
              { t: "Fewer, better", d: "A smaller, considered collection over endless choice." },
              { t: "Considered craft", d: "Makers and workshops chosen for care, not speed." },
              { t: "Longevity", d: "Pieces designed to be repaired, re-loved and passed on." },
              { t: "Calm", d: "Rooms should feel quieter, not louder, with us in them." },
            ].map((x) => (
              <StaggerItem key={x.t}>
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                  <h3 className="font-medium">{x.t}</h3>
                  <p className="mt-2 text-sm text-[var(--muted)]">{x.d}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-20 text-center sm:px-6">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-tight">Live beautifully. Live intentionally.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-[var(--muted)]">VELMORA is a Coretix portfolio demonstration — fictional products, no real transactions.</p>
        </Reveal>
      </section>
    </div>
  );
}