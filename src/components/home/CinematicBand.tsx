"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export function CinematicBand() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.12, 1]);

  return (
    <section ref={ref} className="relative h-[70vh] min-h-[480px] overflow-hidden bg-ink">
      <motion.img
        style={{ scale }}
        src="/images/cinematic.jpg"
        alt="Quiet, furnished living at Liveinn"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-ink/40" />
      <div className="relative z-10 flex h-full items-center justify-center px-6 text-center">
        <h2 className="headline max-w-4xl text-4xl text-cream md:text-6xl">
          A PG that feels sorted —
          <span className="text-bronze-light"> not stressful.</span>
        </h2>
      </div>
    </section>
  );
}
