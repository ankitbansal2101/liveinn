"use client";

import dynamic from "next/dynamic";

const VirtualTour = dynamic(
  () => import("@/components/tour/VirtualTour").then((m) => m.VirtualTour),
  {
    ssr: false,
    loading: () => (
      <section id="virtual-tour" className="bg-ink py-24 text-cream md:py-32">
        <div className="section-pad container-wide">
          <p className="eyebrow">Sample 360° Tour</p>
          <h2 className="headline mt-4 text-5xl text-cream md:text-7xl">
            See Your New Home
            <span className="block italic text-bronze-light">Before You Move In</span>
          </h2>
          <div className="mt-10 aspect-[16/9] animate-pulse rounded-[1.6rem] bg-stone" />
        </div>
      </section>
    ),
  }
);

export function VirtualTourLazy() {
  return <VirtualTour />;
}
