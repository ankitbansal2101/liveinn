import { SITE, whatsappUrl } from "@/data/site";
import { BookingForm } from "@/components/booking/BookingForm";

export function BookVisit() {
  return (
    <section id="book" className="bg-ink py-24 text-cream md:py-32">
      <div className="section-pad container-wide grid gap-12 lg:grid-cols-2">
        <div>
          <p className="eyebrow text-bronze-light">Book a visit</p>
          <h2 className="headline mt-4 text-5xl md:text-6xl">
            Come check the PG
            <span className="mt-2 block text-bronze-light">before you decide.</span>
          </h2>
          <p className="mt-5 max-w-md text-cream/65">
            Free visit. No pressure. {SITE.visitSla} {SITE.visitHours}.
          </p>
          <div className="mt-8 space-y-2 text-sm text-cream/70">
            <p>{SITE.address.full}</p>
            <p>{SITE.phoneDisplay}</p>
            <p>{SITE.email}</p>
          </div>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex rounded-full border border-cream/25 px-6 py-3 text-sm font-semibold tracking-wide uppercase"
          >
            WhatsApp Us
          </a>
        </div>
        <div className="rounded-[1.4rem] bg-cream p-6 text-ink shadow-[0_30px_60px_rgba(0,0,0,0.25)] md:p-10">
          <p className="text-sm font-semibold text-ink">Schedule via WhatsApp</p>
          <p className="mt-1 text-sm text-muted">Takes under a minute.</p>
          <div className="mt-6">
            <BookingForm />
          </div>
        </div>
      </div>
    </section>
  );
}
