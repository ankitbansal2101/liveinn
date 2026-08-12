"use client";

import { useState } from "react";
import { ROOM_FORM_OPTIONS } from "@/data/rooms";
import { bookingWhatsAppMessage, whatsappUrl } from "@/data/site";

export function BookingForm({ compact = false }: { compact?: boolean }) {
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [roomType, setRoomType] = useState<string>(ROOM_FORM_OPTIONS[1].label);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const url = whatsappUrl(bookingWhatsAppMessage(name.trim(), mobile.trim(), roomType));
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={submit} className={compact ? "space-y-4" : "space-y-5"}>
      <label className="block">
        <span className="mb-2 block text-xs tracking-[0.18em] text-muted uppercase">Guest Name</span>
        <input
          required
          name="name"
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full rounded-xl border border-sand bg-white/70 px-4 py-3.5 text-ink outline-none transition focus:border-bronze"
          placeholder="Your name"
        />
      </label>
      <label className="block">
        <span className="mb-2 block text-xs tracking-[0.18em] text-muted uppercase">Mobile Number</span>
        <input
          required
          name="mobile"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          pattern="[0-9+\s-]{10,15}"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          className="w-full rounded-xl border border-sand bg-white/70 px-4 py-3.5 text-ink outline-none transition focus:border-bronze"
          placeholder="10-digit mobile"
        />
      </label>
      <label className="block">
        <span className="mb-2 block text-xs tracking-[0.18em] text-muted uppercase">Room Type</span>
        <select
          name="roomType"
          value={roomType}
          onChange={(e) => setRoomType(e.target.value)}
          className="w-full rounded-xl border border-sand bg-white/70 px-4 py-3.5 text-ink outline-none transition focus:border-bronze"
        >
          {ROOM_FORM_OPTIONS.map((opt) => (
            <option key={opt.id} value={opt.label}>
              {opt.label}
            </option>
          ))}
        </select>
      </label>
      <button
        type="submit"
        className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-bronze px-6 py-4 text-sm font-semibold tracking-wide text-white uppercase transition hover:bg-ink"
      >
        Schedule a Visit
        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </button>
    </form>
  );
}
