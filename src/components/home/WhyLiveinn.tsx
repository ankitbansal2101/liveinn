import { COMPARISON_ROWS } from "@/data/amenities";
import { SplitLines } from "@/components/ui/Reveal";

export function WhyLiveinn() {
  return (
    <section className="bg-cream py-24 md:py-32">
      <div className="section-pad container-wide">
        <div className="max-w-3xl">
          <p className="eyebrow">Clear difference</p>
          <SplitLines lines={["Liveinn vs", "typical PG"]} className="mt-4 text-5xl md:text-6xl" />
          <p className="mt-5 max-w-xl text-muted">
            Same locality. Different standards. Compare what you actually get for your rent.
          </p>
        </div>

        {/* Desktop / tablet comparison table */}
        <div className="mt-12 hidden overflow-hidden rounded-[1.4rem] border border-sand bg-white shadow-[0_24px_60px_rgba(14,13,12,0.06)] md:block">
          <div className="grid grid-cols-[1.1fr_1.2fr_1.2fr] border-b border-sand bg-parchment/70">
            <div className="px-6 py-5 text-xs tracking-[0.2em] text-muted uppercase lg:px-8">Feature</div>
            <div className="border-l border-sand bg-ink px-6 py-5 text-cream lg:px-8">
              <p className="text-[11px] tracking-[0.22em] text-bronze-light uppercase">Liveinn</p>
              <p className="mt-1 font-display text-2xl">Corporate PG</p>
            </div>
            <div className="border-l border-sand px-6 py-5 lg:px-8">
              <p className="text-[11px] tracking-[0.22em] text-muted uppercase">Typical PG</p>
              <p className="mt-1 font-display text-2xl text-stone/70">Usual option</p>
            </div>
          </div>

          {COMPARISON_ROWS.map((row, i) => (
            <div
              key={row.feature}
              className={`grid grid-cols-[1.1fr_1.2fr_1.2fr] border-b border-sand last:border-b-0 ${
                i % 2 === 0 ? "bg-white" : "bg-cream/40"
              }`}
            >
              <div className="flex items-center px-6 py-5 lg:px-8">
                <span className="text-sm font-medium tracking-wide text-ink">{row.feature}</span>
              </div>
              <div className="flex items-center gap-3 border-l border-sand bg-ink/[0.03] px-6 py-5 lg:px-8">
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ink text-[11px] text-cream"
                  aria-hidden
                >
                  ✓
                </span>
                <span className="text-[0.95rem] text-ink">{row.liveinn}</span>
              </div>
              <div className="flex items-center gap-3 border-l border-sand px-6 py-5 lg:px-8">
                <span
                  className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-sand text-[12px] text-muted"
                  aria-hidden
                >
                  ✕
                </span>
                <span className="text-[0.95rem] text-muted">{row.typical}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile stacked comparison cards */}
        <div className="mt-10 space-y-4 md:hidden">
          {COMPARISON_ROWS.map((row) => (
            <article key={row.feature} className="overflow-hidden rounded-2xl border border-sand bg-white">
              <div className="border-b border-sand bg-parchment/60 px-4 py-3">
                <p className="text-xs tracking-[0.18em] text-muted uppercase">{row.feature}</p>
              </div>
              <div className="grid grid-cols-2">
                <div className="border-r border-sand bg-ink p-4 text-cream">
                  <p className="text-[10px] tracking-[0.18em] text-bronze-light uppercase">Liveinn</p>
                  <p className="mt-2 flex gap-2 text-sm leading-snug">
                    <span className="shrink-0 text-bronze-light">✓</span>
                    {row.liveinn}
                  </p>
                </div>
                <div className="p-4">
                  <p className="text-[10px] tracking-[0.18em] text-muted uppercase">Typical PG</p>
                  <p className="mt-2 flex gap-2 text-sm leading-snug text-muted">
                    <span className="shrink-0">✕</span>
                    {row.typical}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-8 text-sm text-muted">
          Based on Liveinn’s published inclusions: zero brokerage, daily housekeeping, WiFi, power backup, CCTV and biometric security.
        </p>
      </div>
    </section>
  );
}
