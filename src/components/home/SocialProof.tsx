import { COMPANIES } from "@/data/site";

export function SocialProof() {
  return (
    <section className="bg-parchment py-20 md:py-24">
      <div className="section-pad container-wide">
        <p className="eyebrow">Community</p>
        <h2 className="headline mt-4 max-w-3xl text-4xl md:text-5xl">
          Professionals from nearby offices choose to live here.
        </h2>
        <p className="mt-4 max-w-2xl text-muted">
          Residents work at companies in the Powai–Andheri East corridor — not a formal partnership list, just who actually stays with us.
        </p>
        <div className="mt-12 flex flex-wrap gap-x-10 gap-y-4">
          {COMPANIES.map((name) => (
            <span key={name} className="font-display text-3xl text-ink/80 md:text-4xl">
              {name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
