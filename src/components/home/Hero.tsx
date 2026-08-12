"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section ref={ref} className="relative h-[100svh] min-h-[640px] overflow-hidden bg-ink">
      <motion.div style={{ scale, y }} className="absolute inset-0">
        <img
          src="/images/hero.jpg"
          alt="Managed co-living PG rooms at Liveinn in Powai and Andheri East"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-ink/40 to-ink/85" />
      </motion.div>

      <motion.div style={{ opacity }} className="relative z-10 flex h-full flex-col justify-end pb-16 pt-28 md:justify-center md:pb-0">
        <div className="section-pad container-wide">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-bronze-light uppercase backdrop-blur">
            Managed co-living · Powai & Andheri East
          </div>
          <h1 className="sr-only">
            Best PG in Andheri East & Powai Corporate Paying Guest Near L&T & SEEPZ
          </h1>
          <p className="headline mt-5 max-w-4xl text-[14vw] text-cream sm:text-[10vw] md:text-[6.5rem]">
            <span className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                Live near work.
              </motion.span>
            </span>
            <span className="mt-1 block overflow-hidden text-bronze-light">
              <motion.span
                className="block"
                initial={{ y: "110%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                Skip the PG stress.
              </motion.span>
            </span>
          </p>
          <motion.p
            className="mt-6 max-w-xl text-base text-cream/75 md:text-lg"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
          >
            Fully furnished PG for working professionals — WiFi, housekeeping, security and zero brokerage. Walk to L&T, SEEPZ & metro.
          </motion.p>
          <motion.div
            className="mt-8 flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
          >
            <Link
              href="#rooms"
              className="group inline-flex items-center gap-2 rounded-full bg-bronze px-6 py-3.5 text-sm font-semibold tracking-[0.08em] text-white uppercase"
            >
              Explore Rooms
              <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
            </Link>
            <Link
              href="#virtual-tour"
              className="group inline-flex items-center gap-2 rounded-full border border-cream/30 px-6 py-3.5 text-sm font-semibold tracking-[0.08em] text-cream uppercase"
            >
              Virtual Tour
            </Link>
          </motion.div>
          <motion.div
            className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[11px] font-semibold tracking-[0.16em] text-cream/80 uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
          >
            <span>From ₹10,000/mo</span>
            <span>Zero brokerage</span>
            <span>100+ beds</span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
