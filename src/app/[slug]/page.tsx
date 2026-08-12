import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LANDING_PAGES, getLanding } from "@/data/landings";
import { LandingTemplate } from "@/components/landing/LandingTemplate";
import { SITE } from "@/data/site";

export function generateStaticParams() {
  return LANDING_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const page = getLanding(slug);
  if (!page) return {};
  return {
    title: page.metaTitle.replace(" | Liveinn", ""),
    description: page.metaDescription,
    alternates: { canonical: `${SITE.url}/${page.slug}` },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url: `${SITE.url}/${page.slug}`,
    },
  };
}

export default async function LandingRoute({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const page = getLanding(slug);
  if (!page) notFound();
  return <LandingTemplate page={page} />;
}
