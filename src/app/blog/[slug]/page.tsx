import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BLOG_POSTS, getPost } from "@/data/blog";
import { SITE } from "@/data/site";
import Link from "next/link";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.metaTitle.replace(" | Liveinn", ""),
    description: post.metaDescription,
    alternates: { canonical: `${SITE.url}/blog/${post.slug}` },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  return (
    <main className="bg-cream pt-28 pb-20">
      <article className="section-pad container-wide max-w-3xl">
        <Link href="/blog" className="text-sm tracking-[0.16em] text-muted uppercase">
          ← Journal
        </Link>
        <p className="mt-6 text-xs tracking-[0.16em] text-muted uppercase">{post.date}</p>
        <h1 className="headline mt-3 text-4xl md:text-6xl">{post.title}</h1>
        <p className="mt-5 text-lg text-muted">{post.excerpt}</p>
        {post.sections.map((s) => (
          <section key={s.heading} className="mt-12">
            <h2 className="font-display text-3xl">{s.heading}</h2>
            <p className="mt-4 leading-7 text-stone">{s.body}</p>
          </section>
        ))}
      </article>
    </main>
  );
}
