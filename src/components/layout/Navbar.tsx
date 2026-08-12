"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE } from "@/data/site";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/#rooms", label: "Rooms" },
  { href: "/#virtual-tour", label: "Virtual Tour" },
  { href: "/#amenities", label: "Amenities" },
  { href: "/#location", label: "Location" },
  { href: "/#faq", label: "FAQs" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "bg-ink/80 shadow-[0_8px_40px_rgba(0,0,0,0.28)] backdrop-blur-xl"
          : "bg-transparent"
      }`}
    >
      <div className="section-pad container-wide flex h-16 items-center justify-between md:h-[4.5rem]">
        <Link href="/" className="font-display text-[1.4rem] font-bold tracking-tight text-cream" onClick={() => setOpen(false)}>
          {SITE.name}
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[0.8rem] font-medium tracking-wide text-cream/75 transition-colors hover:text-cream"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/#book"
            className="group hidden items-center gap-2 rounded-full bg-bronze px-5 py-2.5 text-[0.75rem] font-semibold tracking-wide text-white uppercase transition hover:bg-teal-600 md:inline-flex"
          >
            Book a Visit
            <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
          </Link>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center text-cream lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <div
        className={`lg:hidden overflow-hidden transition-[height,opacity] duration-500 ${
          open ? "h-[100dvh] opacity-100" : "h-0 opacity-0"
        }`}
      >
        <nav className="section-pad flex h-[calc(100dvh-4rem)] flex-col justify-between bg-ink pb-10 pt-8" aria-label="Mobile">
          <div className="flex flex-col gap-6">
            {LINKS.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-display text-4xl font-bold text-cream"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <Link
            href="/#book"
            onClick={() => setOpen(false)}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-bronze px-6 py-3 text-sm font-semibold tracking-wide text-white uppercase"
          >
            Book a Visit →
          </Link>
        </nav>
      </div>
    </header>
  );
}
