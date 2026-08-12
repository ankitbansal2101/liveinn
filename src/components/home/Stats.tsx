"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/data/site";

const STATS = [
  { end: SITE.residents, suffix: "+", label: "Happy Residents", decimals: 0 },
  { end: SITE.rating, suffix: "/5", label: "Resident Rating", decimals: 1 },
  { end: 24, suffix: "/7", label: "Managed Support", decimals: 0 },
  { end: 0, suffix: "", label: "Brokerage", prefix: "ZERO", decimals: 0 },
];

export function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setOn(true);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="bg-cream">
      <div ref={ref} className="section-pad container-wide grid grid-cols-2 gap-8 py-14 md:grid-cols-4 md:py-20">
        {STATS.map((stat) => (
          <div key={stat.label} className="border-l border-sand pl-5">
            <p className="font-display text-4xl text-ink md:text-5xl">
              {stat.prefix ? (
                stat.prefix
              ) : (
                <CountUp on={on} end={stat.end} decimals={stat.decimals} suffix={stat.suffix} />
              )}
            </p>
            <p className="mt-2 text-xs tracking-[0.18em] text-muted uppercase">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function CountUp({
  on,
  end,
  decimals,
  suffix,
}: {
  on: boolean;
  end: number;
  decimals: number;
  suffix: string;
}) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!on) return;
    const start = performance.now();
    const duration = 1100;
    let frame: number;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(end * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [on, end]);

  return (
    <>
      {value.toFixed(decimals)}
      {suffix}
    </>
  );
}
