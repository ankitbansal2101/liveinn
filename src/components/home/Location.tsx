import Link from "next/link";
import { HOME_LANDMARKS } from "@/data/locations";
import { SplitLines } from "@/components/ui/Reveal";
import { SITE } from "@/data/site";

export function Location() {
  return (
    <section id="location" className="bg-ink py-24 text-cream md:py-32">
      <div className="section-pad container-wide">
        <SplitLines lines={["5 minutes", "from work."]} className="text-5xl text-cream md:text-6xl" />
        <p className="mt-6 max-w-xl text-cream/65">
          On Saki Vihar Road — walk to L&T Gate 7, short hop to Hiranandani, SEEPZ and Aqua Line metro.
        </p>
        <div className="mt-14">
          {HOME_LANDMARKS.map((spot, i) => {
            const inner = (
              <>
                <span className="font-display text-3xl md:text-4xl">{spot.name}</span>
                <span className="text-bronze-light">
                  {spot.time} {spot.mode.toLowerCase()}
                </span>
              </>
            );
            const className =
              "flex items-center justify-between border-t border-white/10 py-5 transition hover:pl-2";
            return spot.href ? (
              <Link key={spot.id} href={spot.href} className={className} style={{ transitionDelay: `${i * 40}ms` }}>
                {inner}
              </Link>
            ) : (
              <div key={spot.id} className={className}>
                {inner}
              </div>
            );
          })}
        </div>
        <a
          href={SITE.address.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex text-sm tracking-[0.16em] text-bronze-light uppercase"
        >
          Open in Google Maps →
        </a>
      </div>
    </section>
  );
}
