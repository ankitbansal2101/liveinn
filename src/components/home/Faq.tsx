"use client";

import { useState } from "react";
import { HOME_FAQS } from "@/data/faqs";
import { SITE, whatsappUrl } from "@/data/site";

export function Faq({
  items = HOME_FAQS,
  title = "Questions before you move in?",
}: {
  items?: { question: string; answer: string }[];
  title?: string;
}) {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="bg-parchment py-24 md:py-32">
      <div className="section-pad container-wide">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">FAQs</p>
            <h2 className="headline mt-3 text-4xl text-ink md:text-6xl">{title}</h2>
            <p className="mt-4 max-w-lg text-muted">
              Straight answers on rent, deposit, amenities, location and house rules — so you can decide faster.
            </p>
          </div>
          <a
            href={whatsappUrl("Hi Liveinn, I have a question about the PG.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full border border-ink/15 bg-white px-5 py-3 text-sm font-medium text-ink transition hover:border-bronze hover:text-bronze"
          >
            Still stuck? WhatsApp us
          </a>
        </div>

        <div className="mt-12 space-y-3">
          {items.map((item, i) => {
            const isOpen = open === i;
            const panelId = `faq-panel-${i}`;
            const buttonId = `faq-button-${i}`;
            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-2xl border transition-all duration-300 ${
                  isOpen
                    ? "border-bronze/30 bg-white shadow-[0_12px_40px_rgba(11,18,32,0.08)]"
                    : "border-sand bg-white/70 hover:border-sand hover:bg-white"
                }`}
              >
                <button
                  id={buttonId}
                  type="button"
                  className="flex w-full items-start gap-4 px-5 py-5 text-left md:items-center md:gap-6 md:px-6"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpen(isOpen ? -1 : i)}
                >
                  <span
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-semibold tracking-wide transition ${
                      isOpen ? "bg-bronze text-white" : "bg-parchment text-muted"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 text-base font-semibold leading-snug text-ink md:text-lg">
                    {item.question}
                  </span>
                  <span
                    className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-lg leading-none transition-transform duration-300 ${
                      isOpen
                        ? "rotate-45 border-bronze bg-bronze text-white"
                        : "border-sand bg-cream text-ink"
                    }`}
                    aria-hidden
                  >
                    +
                  </span>
                </button>
                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-sand/80 px-5 pb-5 pt-0 md:px-6">
                      <p className="pt-4 pl-12 text-[0.95rem] leading-7 text-muted md:pl-14">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-sm text-muted">
          Prefer calling?{" "}
          <a href={`tel:${SITE.phone}`} className="font-medium text-bronze hover:underline">
            {SITE.phoneDisplay}
          </a>
        </p>
      </div>
    </section>
  );
}
