import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Reveal } from "@/components/motion";
import { journalPosts } from "../page";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = journalPosts.find((p) => p.slug === slug);
  return { title: post ? `${post.title} — VELMORA` : "Journal — VELMORA" };
}

export default async function JournalPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = journalPosts.find((p) => p.slug === slug);
  if (!post) return notFound();
  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <Link href="/journal" className="text-xs text-[var(--muted)] hover:underline">← Journal</Link>
      <Reveal>
        <p className="mt-6 text-xs uppercase tracking-widest text-[var(--muted)]">{post.tag} · {post.date}</p>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight">{post.title}</h1>
      </Reveal>
      <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-2xl">
        <Image src={post.image} alt={post.title} fill className="object-cover" sizes="100vw" />
      </div>
      <Reveal delay={0.1}>
        <div className="mt-8 space-y-5 text-[var(--muted)] leading-relaxed">
          <p>{post.excerpt}</p>
          <p>Considered living is less about owning more and more about choosing well. Each piece should earn its place — through material, proportion and the quiet way it lives in your home.</p>
          <p>We design for longevity: finishes that age gracefully, silhouettes that outlast trends, and materials that grow more beautiful with use.</p>
        </div>
      </Reveal>
    </article>
  );
}