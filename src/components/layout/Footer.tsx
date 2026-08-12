import Link from "next/link";
import { SITE, whatsappUrl } from "@/data/site";
import { LANDING_PAGES } from "@/data/landings";

export function Footer() {
  return (
    <footer className="bg-ink text-cream">
      <div className="section-pad container-wide grid gap-12 py-16 md:grid-cols-4 md:py-24">
        <div className="md:col-span-2">
          <p className="font-display text-4xl font-bold tracking-tight">{SITE.name}</p>
          <p className="mt-4 max-w-md text-cream/65">
            Managed co-living PG in Powai & Andheri East for working professionals. Zero brokerage. Walk to work.
          </p>
          <a href={whatsappUrl()} className="mt-6 inline-flex text-bronze-light hover:text-cream">
            WhatsApp {SITE.phoneDisplay}
          </a>
        </div>
        <div>
          <p className="eyebrow">Explore</p>
          <ul className="mt-4 space-y-2 text-cream/70">
            {LANDING_PAGES.slice(0, 6).map((page) => (
              <li key={page.slug}>
                <Link href={`/${page.slug}`} className="hover:text-cream">
                  {page.title}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/blog" className="hover:text-cream">
                Blog
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-cream">
                FAQs
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="eyebrow">Visit</p>
          <p className="mt-4 text-cream/70">{SITE.address.full}</p>
          <a href={`mailto:${SITE.email}`} className="mt-3 block text-cream/70 hover:text-cream">
            {SITE.email}
          </a>
          <a href={`tel:${SITE.phone}`} className="mt-2 block text-cream/70 hover:text-cream">
            {SITE.phoneDisplay}
          </a>
        </div>
      </div>
      <div className="section-pad container-wide flex flex-col gap-3 border-t border-white/10 py-6 text-sm text-cream/45 md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} {SITE.legalName}. All rights reserved.</p>
        <div className="flex flex-wrap gap-5">
          <Link href="/privacy-policy" className="hover:text-cream">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-cream">Terms</Link>
          <Link href="/refund-policy" className="hover:text-cream">Refund Policy</Link>
        </div>
      </div>
    </footer>
  );
}
