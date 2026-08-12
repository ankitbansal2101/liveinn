import { SITE } from "@/data/site";

export function Testimonials() {
  return (
    <section className="bg-cream py-24 md:py-28">
      <div className="section-pad container-wide">
        <p className="eyebrow">Resident rating</p>
        <h2 className="headline mt-4 text-5xl md:text-7xl">
          {SITE.rating}/5
          <span className="block text-3xl italic text-muted md:text-4xl">from {SITE.reviewCount}+ Google reviews</span>
        </h2>
        <p className="mt-6 max-w-xl text-muted">
          Individual review quotes will be published here once residents have given written permission. Until then, the rating above is the verified figure from the existing Liveinn website.
        </p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <article key={i} className="rounded-[1.3rem] border border-dashed border-sand p-6">
              <p className="text-xs tracking-[0.18em] text-muted uppercase">Review placeholder</p>
              <p className="mt-4 font-display text-2xl text-fog">Resident quote coming soon.</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
