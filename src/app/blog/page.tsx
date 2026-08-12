import type { Metadata } from "next";
import Link from "next/link";
import { BLOG_POSTS } from "@/data/blog";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Blog — PG guides for Powai & Andheri East",
  description: "Practical guides for working professionals finding PG accommodation in Powai and Andheri East, Mumbai.",
  alternates: { canonical: `${SITE.url}/blog` },
};

export default function BlogIndex() {
  return (
    <main className="bg-cream pt-28 pb-20">
      <div className="section-pad container-wide">
        <p className="eyebrow">Journal</p>
        <h1 className="headline mt-4 text-5xl md:text-7xl">Guides for living near work.</h1>
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {BLOG_POSTS.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group rounded-[1.4rem] bg-white p-8">
              <p className="text-xs tracking-[0.16em] text-muted uppercase">{post.date}</p>
              <h2 className="mt-3 font-display text-3xl group-hover:text-bronze">{post.title}</h2>
              <p className="mt-3 text-muted">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
