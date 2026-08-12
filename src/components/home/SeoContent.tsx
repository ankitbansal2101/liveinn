import { HOME_SEO_BLOCKS } from "@/data/landings";

export function SeoContent() {
  return (
    <section className="bg-cream pb-24">
      <div className="section-pad container-wide max-w-4xl text-[0.95rem] leading-7 text-stone">
        <h2 className="font-display text-4xl text-ink">{HOME_SEO_BLOCKS.whyBest.heading}</h2>
        {HOME_SEO_BLOCKS.whyBest.paragraphs.map((p) => (
          <p key={p.slice(0, 40)} className="mt-4">
            {p}
          </p>
        ))}

        <h3 className="mt-12 font-display text-3xl text-ink">PG Near Major Landmarks in Powai & Andheri East</h3>
        <ul className="mt-4 grid gap-2 md:grid-cols-2">
          {HOME_SEO_BLOCKS.landmarks.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>

        <h3 className="mt-12 font-display text-3xl text-ink">Who Should Choose This Corporate PG in Powai & Andheri East?</h3>
        <ul className="mt-4 space-y-2">
          {HOME_SEO_BLOCKS.who.map((item) => (
            <li key={item}>✔ {item}</li>
          ))}
        </ul>

        <h3 className="mt-12 font-display text-3xl text-ink">Types of PG Rooms Available at Liveinn</h3>
        <p className="mt-4">{HOME_SEO_BLOCKS.roomsCopy}</p>

        <h3 className="mt-12 font-display text-3xl text-ink">What&apos;s Included in the Rent — No Hidden Charges</h3>
        <p className="mt-4">{HOME_SEO_BLOCKS.includedCopy}</p>

        <h3 className="mt-12 font-display text-3xl text-ink">Why Powai & Andheri East Are Mumbai&apos;s Best Locations for Corporate PGs</h3>
        <p className="mt-4">{HOME_SEO_BLOCKS.locationCopy}</p>

        <h3 className="mt-12 font-display text-3xl text-ink">Liveinn vs Other PGs in Powai & Andheri East</h3>
        <p className="mt-4">{HOME_SEO_BLOCKS.vsCopy}</p>
      </div>
    </section>
  );
}
