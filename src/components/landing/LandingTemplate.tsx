import Link from "next/link";
import type { LandingPage } from "@/data/landings";
import { ROOMS } from "@/data/rooms";
import { AMENITIES } from "@/data/amenities";
import { LANDMARKS } from "@/data/locations";
import { SITE, whatsappUrl } from "@/data/site";
import { BookingForm } from "@/components/booking/BookingForm";
import { Faq } from "@/components/home/Faq";

export function LandingTemplate({ page }: { page: LandingPage }) {
  return (
    <main>
      <section className="relative overflow-hidden bg-ink pt-28 pb-20 text-cream md:pt-36 md:pb-28">
        <img src="/images/hero.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/40 to-ink/85" />
        <div className="section-pad container-wide relative">
          <p className="eyebrow text-bronze-light">{page.eyebrow}</p>
          <h1 className="headline mt-5 max-w-4xl text-5xl md:text-7xl">
            {page.headline}
            <span className="mt-3 block text-3xl italic text-bronze-light md:text-4xl">{page.headlineAccent}</span>
          </h1>
          <p className="mt-6 max-w-2xl text-cream/75">{page.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#book" className="rounded-full bg-cream px-6 py-3 text-sm tracking-[0.16em] text-ink uppercase">
              Book a Free Visit
            </Link>
            <Link href="#pricing" className="rounded-full border border-cream/30 px-6 py-3 text-sm tracking-[0.16em] uppercase">
              View Pricing
            </Link>
          </div>
          <p className="mt-8 text-sm text-cream/60">
            {SITE.rating}/5 — {SITE.reviewCount} Reviews · Zero Brokerage · {SITE.residents}+ Professionals
          </p>
        </div>
      </section>

      {page.stats && (
        <section className="bg-cream">
          <div className="section-pad container-wide grid grid-cols-2 gap-8 py-12 md:grid-cols-4">
            {page.stats.map((s) => (
              <div key={s.label}>
                <p className="font-display text-4xl">{s.value}</p>
                <p className="mt-1 text-xs tracking-[0.16em] text-muted uppercase">{s.label}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {page.sections.map((section) => (
        <section key={section.heading} className="bg-cream py-16">
          <div className="section-pad container-wide max-w-4xl">
            <h2 className="font-display text-4xl md:text-5xl">{section.heading}</h2>
            {section.body.split("\n\n").map((p) => (
              <p key={p.slice(0, 48)} className="mt-5 text-stone leading-7">
                {p}
              </p>
            ))}
            {section.bullets && (
              <ul className="mt-6 space-y-2 text-stone">
                {section.bullets.map((b) => (
                  <li key={b}>✔ {b}</li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}

      <section id="pricing" className="bg-parchment py-20">
        <div className="section-pad container-wide">
          <h2 className="headline text-5xl">Room types & pricing</h2>
          <p className="mt-3 text-muted">All prices monthly. Zero brokerage. 2-month refundable deposit.</p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {ROOMS.map((room) => (
              <article key={room.id} className="rounded-[1.3rem] bg-white p-6">
                <p className="text-xs tracking-[0.18em] text-bronze uppercase">{room.occupancy}</p>
                <h3 className="mt-2 font-display text-3xl">{room.name}</h3>
                <p className="mt-2 font-display text-2xl">{room.priceLabel}</p>
                <ul className="mt-4 space-y-1 text-sm text-stone">
                  {room.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <a href="#book" className="mt-6 inline-block text-sm tracking-[0.14em] uppercase">
                  Check Availability →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream py-20">
        <div className="section-pad container-wide">
          <h2 className="headline text-5xl">Amenities</h2>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 md:grid-cols-4">
            {AMENITIES.slice(0, 8).map((a) => (
              <div key={a.id} className="rounded-2xl bg-parchment p-5">
                <p className="font-display text-2xl">{a.name}</p>
                <p className="mt-1 text-sm text-muted">{a.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 text-cream">
        <div className="section-pad container-wide">
          <h2 className="headline text-5xl">Distance from key landmarks</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {LANDMARKS.map((l) => (
              <div key={l.id} className="border-t border-white/10 pt-4">
                <p className="font-display text-3xl">{l.time}</p>
                <p className="mt-1">{l.name}</p>
                <p className="text-sm text-cream/50">{l.mode}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Faq items={page.faqs} title={`Frequently Asked Questions — ${page.title}`} />

      {page.related.length > 0 && (
        <section className="bg-cream py-12">
          <div className="section-pad container-wide">
            <p className="eyebrow">Also see</p>
            <div className="mt-4 flex flex-wrap gap-4">
              {page.related.map((r) => (
                <Link key={r.href} href={r.href} className="text-stone underline-offset-4 hover:underline">
                  {r.label}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section id="book" className="bg-parchment py-20">
        <div className="section-pad container-wide grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="headline text-5xl">Book a Free Visit</h2>
            <p className="mt-4 text-muted">
              Send your details and we will confirm a slot within 30 minutes. {SITE.visitHours}.
            </p>
            <p className="mt-6 text-sm">{SITE.address.full}</p>
            <a href={whatsappUrl()} className="mt-3 block text-bronze">
              {SITE.phoneDisplay}
            </a>
          </div>
          <div className="rounded-[1.4rem] bg-white p-6 md:p-8">
            <BookingForm />
          </div>
        </div>
      </section>
    </main>
  );
}
