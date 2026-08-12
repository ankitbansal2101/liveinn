import { AMENITIES } from "@/data/amenities";
import { Reveal, SplitLines } from "@/components/ui/Reveal";

export function Amenities() {
  return (
    <section id="amenities" className="bg-parchment py-24 md:py-32">
      <div className="section-pad container-wide">
        <SplitLines lines={["Amenities that", "actually matter."]} className="text-5xl text-ink md:text-6xl" />
        <div className="mt-16 grid gap-px bg-sand md:grid-cols-3">
          {AMENITIES.map((item, i) => (
            <Reveal key={item.id} delay={(i % 3) * 0.05} className="bg-parchment">
              <article className="group h-full bg-parchment p-8 transition-colors hover:bg-cream">
                <p className="text-[11px] tracking-[0.22em] text-bronze uppercase">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-6 font-display text-4xl transition-transform duration-500 group-hover:-translate-y-1">
                  {item.name}
                </h3>
                <p className="mt-3 text-muted">{item.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
