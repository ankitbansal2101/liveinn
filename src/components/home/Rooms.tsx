"use client";

import { useRef } from "react";
import { ROOMS } from "@/data/rooms";
import { Reveal, SplitLines } from "@/components/ui/Reveal";
import { whatsappUrl } from "@/data/site";

export function Rooms() {
  return (
    <section id="rooms" className="bg-cream py-24 md:py-32">
      <div className="section-pad container-wide">
        <SplitLines lines={["Pick your", "sharing type."]} className="text-5xl text-ink md:text-7xl" />
        <p className="mt-6 max-w-lg text-muted">
          Single, double or triple — all fully furnished with WiFi, housekeeping and power backup. Zero brokerage.
        </p>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {ROOMS.map((room, i) => (
            <Reveal key={room.id} delay={i * 0.08}>
              <RoomCard room={room} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function RoomCard({ room }: { room: (typeof ROOMS)[number] }) {
  const ref = useRef<HTMLElement>(null);

  function onMove(e: React.MouseEvent) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty("--rx", `${y * -4}deg`);
    el.style.setProperty("--ry", `${x * 6}deg`);
    el.style.setProperty("--ix", `${x * 8}px`);
    el.style.setProperty("--iy", `${y * 8}px`);
  }

  function onLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--ix", "0px");
    el.style.setProperty("--iy", "0px");
  }

  return (
    <article
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="group overflow-hidden rounded-[1.4rem] bg-white shadow-[0_20px_50px_rgba(14,13,12,0.08)] transition-transform duration-500 [transform:perspective(900px)_rotateX(var(--rx,0))_rotateY(var(--ry,0))]"
    >
      <div className="relative aspect-[4/5] overflow-hidden">
        <img
          src={room.image}
          alt={`${room.name} — ${room.occupancy} at Liveinn`}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 [transform:translate3d(var(--ix,0),var(--iy,0),0)_scale(1.04)]"
        />
        {room.badge && (
          <span className="absolute left-4 top-4 rounded-full bg-ink/80 px-3 py-1 text-[10px] tracking-[0.18em] text-cream uppercase backdrop-blur">
            {room.badge}
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/80 to-transparent p-5 text-cream">
          <p className="text-[11px] tracking-[0.2em] uppercase">{room.occupancy}</p>
          <p className="font-display text-4xl">{room.priceLabel}</p>
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-display text-3xl">{room.name}</h3>
            <p className="mt-1 text-sm text-muted">
              {room.occupancyCount} {room.occupancyCount === 1 ? "person" : "people"} · {room.cooling}
            </p>
          </div>
        </div>
        <ul className="mt-4 space-y-1.5 text-sm text-stone">
          {room.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <div className="mt-6 flex gap-3">
          <a href="#virtual-tour" className="group inline-flex items-center gap-1 text-sm tracking-[0.12em] uppercase">
            View Room <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </a>
          <a
            href={whatsappUrl(`Hi Liveinn, I want to check availability for ${room.shortName}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto text-sm tracking-[0.12em] text-bronze uppercase"
          >
            Check Availability
          </a>
        </div>
      </div>
    </article>
  );
}
