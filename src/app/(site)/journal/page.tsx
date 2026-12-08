import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Journal — VELMORA" };
import Image from "next/image";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";

const posts = [
  { slug: "the-art-of-fewer-things", title: "The art of fewer things", excerpt: "How restraint creates rooms that breathe.", date: "2026-05-12", image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80", tag: "Philosophy" },
  { slug: "materials-that-age-well", title: "Materials that age well", excerpt: "Oak, linen, stone and brass — why they get better with time.", date: "2026-04-28", image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=80", tag: "Materials" },
  { slug: "a-bedroom-for-rest", title: "A bedroom for rest", excerpt: "Layering texture and light for quieter nights.", date: "2026-04-10", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&q=80", tag: "Spaces" },
];

export default function Journal() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-widest text-[var(--muted)]">Journal</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">Notes on considered living</h1>
      </Reveal>
      <Stagger className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <StaggerItem key={p.slug}>
            <Link href={`/journal/${p.slug}`} className="group block">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[var(--surface-2)]">
                <Image src={p.image} alt={p.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" sizes="(max-width:768px) 100vw, 33vw" />
              </div>
              <p className="mt-4 text-xs uppercase tracking-widest text-[var(--muted)]">{p.tag} · {p.date}</p>
              <h2 className="mt-1 text-xl font-semibold tracking-tight group-hover:underline">{p.title}</h2>
              <p className="mt-2 text-sm text-[var(--muted)]">{p.excerpt}</p>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
    </div>
  );
}

export const journalPosts = posts;