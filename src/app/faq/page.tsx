import type { Metadata } from "next";
import { FULL_FAQS } from "@/data/faqs";
import { Faq } from "@/components/home/Faq";
import { SITE, whatsappUrl } from "@/data/site";

export const metadata: Metadata = {
  title: "FAQ — PG in Powai & Andheri East",
  description: "Everything you need to know about Liveinn PG in Powai & Andheri East — pricing, booking, amenities, house rules and deposit refunds.",
  alternates: { canonical: `${SITE.url}/faq` },
};

export default function FaqPage() {
  const items = FULL_FAQS.flatMap((g) => g.items);
  return (
    <main className="bg-cream pt-24">
      <div className="section-pad container-wide py-12">
        <h1 className="headline text-5xl md:text-7xl">Frequently Asked Questions</h1>
        <p className="mt-4 max-w-xl text-muted">Everything you need to know about Liveinn PG in Powai & Andheri East.</p>
      </div>
      {FULL_FAQS.map((group) => (
        <div key={group.category}>
          <Faq items={group.items} title={group.category} />
        </div>
      ))}
      <section className="bg-ink py-16 text-center text-cream">
        <h2 className="font-display text-4xl">Still have questions?</h2>
        <p className="mt-3 text-cream/65">WhatsApp us or call directly. We respond within 30 minutes, 7 days a week.</p>
        <a href={whatsappUrl()} className="mt-6 inline-block rounded-full bg-bronze px-6 py-3 font-semibold text-white">
          WhatsApp Us · {SITE.phoneDisplay}
        </a>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: items.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: { "@type": "Answer", text: item.answer },
            })),
          }),
        }}
      />
    </main>
  );
}
