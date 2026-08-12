"use client";

import { useEffect, useRef, useState } from "react";

const MOMENTS = [
  {
    id: "work",
    title: "Work",
    copy: "A desk, reliable WiFi and a quiet room — so the office is five minutes away, not two hours.",
    image: "/images/life-work.jpg",
  },
  {
    id: "relax",
    title: "Relax",
    copy: "Come back to a cleaned room, not a chore list. Housekeeping is already taken care of.",
    image: "/images/life-relax.jpg",
  },
  {
    id: "eat",
    title: "Eat",
    copy: "Optional home-style veg and non-veg meals, or cook in the shared modular kitchen.",
    image: "/images/life-eat.jpg",
  },
  {
    id: "connect",
    title: "Connect",
    copy: "A community of working professionals from L&T, TCS, Accenture, Nomura and nearby companies.",
    image: "/images/life-connect.jpg",
  },
  {
    id: "sleep",
    title: "Sleep",
    copy: "Biometric entry, CCTV and a no-visitor policy. Your room stays yours.",
    image: "/images/life-sleep.jpg",
  },
];

export function LifeAtLiveinn() {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers = refs.current.map((el, i) => {
      if (!el) return null;
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActive(i);
        },
        { threshold: 0.55 }
      );
      io.observe(el);
      return io;
    });
    return () => observers.forEach((io) => io?.disconnect());
  }, []);

  return (
    <section className="bg-ink text-cream">
      <div className="section-pad container-wide py-20 md:py-28">
        <p className="eyebrow">Day-to-day living</p>
        <h2 className="headline mt-4 text-5xl md:text-6xl">More than just a bed.</h2>
      </div>

      <div className="relative md:grid md:grid-cols-2">
        <div className="section-pad hidden md:sticky md:top-24 md:block md:h-[80vh] md:self-start">
          <p className="max-w-sm text-lg text-cream/70">Everything you need to live comfortably.</p>
          <p className="mt-10 font-display text-7xl italic text-bronze-light">{MOMENTS[active].title}</p>
          <p className="mt-6 max-w-sm text-cream/70">{MOMENTS[active].copy}</p>
        </div>
        <div>
          {MOMENTS.map((moment, i) => (
            <div
              key={moment.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              className="relative min-h-[70vh] overflow-hidden md:min-h-[80vh]"
            >
              <img src={moment.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-ink/35" />
              <div className="relative flex h-full min-h-[70vh] items-end p-8 md:hidden">
                <div>
                  <p className="font-display text-5xl italic">{moment.title}</p>
                  <p className="mt-3 max-w-sm text-cream/80">{moment.copy}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
