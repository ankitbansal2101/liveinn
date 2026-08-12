"use client";

import { useEffect, useState } from "react";

export function PageReveal() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const t = window.setTimeout(() => setShow(false), 800);
    return () => window.clearTimeout(t);
  }, []);

  if (!show) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[80] flex items-center justify-center bg-ink">
      <p className="font-display text-4xl font-bold tracking-tight text-cream md:text-5xl">Liveinn</p>
    </div>
  );
}
