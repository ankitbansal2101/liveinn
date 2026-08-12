"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  Expand,
  Minimize,
  Minus,
  Plus,
  RefreshCw,
  RotateCw,
} from "lucide-react";
import { TOUR_DISCLAIMER, TOUR_MAPS_URL, TOUR_SCENES, type TourScene } from "@/data/tour";
import { whatsappUrl } from "@/data/site";

type MarzipanoModule = typeof import("marzipano");

function loadImage(src: string) {
  return new Promise<boolean>((resolve) => {
    const img = new Image();
    img.onload = () => resolve(true);
    img.onerror = () => resolve(false);
    img.src = src;
  });
}

export function VirtualTour() {
  const stageRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<InstanceType<MarzipanoModule["Viewer"]> | null>(null);
  const scenesRef = useRef<Record<string, InstanceType<MarzipanoModule["Scene"]>>>({});
  const marzipanoRef = useRef<MarzipanoModule | null>(null);
  const [ready, setReady] = useState(false);
  const [activeId, setActiveId] = useState(TOUR_SCENES[0].id);
  const [missing, setMissing] = useState<Record<string, boolean>>({});
  const [autoRotate, setAutoRotate] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const switchScene = useCallback(async (id: string) => {
    const Marzipano = marzipanoRef.current;
    const viewer = viewerRef.current;
    if (!Marzipano || !viewer) return;

    const config = TOUR_SCENES.find((s) => s.id === id);
    if (!config) return;

    const ok = await loadImage(config.image);
    if (!ok) {
      setMissing((prev) => ({ ...prev, [id]: true }));
      setActiveId(id);
      return;
    }

    setMissing((prev) => ({ ...prev, [id]: false }));

    if (!scenesRef.current[id]) {
      const source = Marzipano.ImageUrlSource.fromString(config.image);
      const geometry = new Marzipano.EquirectGeometry([{ width: 4096 }]);
      const limiter = Marzipano.RectilinearView.limit.traditional(4096, (120 * Math.PI) / 180);
      const view = new Marzipano.RectilinearView({ yaw: 0, pitch: 0, fov: Math.PI / 2 }, limiter);
      const scene = viewer.createScene({ source, geometry, view, pinFirstLevel: true });

      config.hotspots.forEach((hotspot) => {
        const el = document.createElement("button");
        el.type = "button";
        el.className =
          "group relative flex h-8 w-8 items-center justify-center rounded-full border border-white/70 bg-bronze/90 hotspot-pulse";
        el.setAttribute("aria-label", hotspot.label);
        el.innerHTML = `<span class="pointer-events-none absolute left-10 hidden whitespace-nowrap rounded-full bg-ink/90 px-3 py-1 text-[11px] tracking-[0.14em] text-cream uppercase shadow-lg group-hover:block group-focus:block">${hotspot.label}</span>`;
        el.addEventListener("click", (ev) => {
          ev.stopPropagation();
          void switchScene(hotspot.target);
        });
        scene.hotspotContainer().createHotspot(el, { yaw: hotspot.yaw, pitch: hotspot.pitch });
      });

      scenesRef.current[id] = scene;
    }

    scenesRef.current[id].switchTo({ transitionDuration: 900 });
    setActiveId(id);
  }, []);

  useEffect(() => {
    let cancelled = false;
    const root = containerRef.current;
    if (!root) return;

    (async () => {
      try {
        const Marzipano = await import("marzipano");
        if (cancelled || !containerRef.current) return;
        marzipanoRef.current = Marzipano;
        const viewer = new Marzipano.Viewer(containerRef.current, {
          controls: { mouseViewMode: "drag" },
        });
        viewerRef.current = viewer;
        setReady(true);
        await switchScene(TOUR_SCENES[0].id);
      } catch {
        if (!cancelled) setError("The 360° viewer could not start. Please refresh and try again.");
      }
    })();

    return () => {
      cancelled = true;
      viewerRef.current?.destroy();
      viewerRef.current = null;
      scenesRef.current = {};
    };
  }, [switchScene]);

  useEffect(() => {
    const Marzipano = marzipanoRef.current;
    const viewer = viewerRef.current;
    if (!ready || !Marzipano || !viewer) return;
    if (autoRotate) {
      viewer.setIdleMovement(1200, Marzipano.autorotate({ yawSpeed: 0.04, targetPitch: 0 }));
    } else {
      viewer.stopMovement();
    }
  }, [autoRotate, ready, activeId]);

  useEffect(() => {
    const onFs = () => {
      setFullscreen(!!document.fullscreenElement);
      viewerRef.current?.updateSize();
    };
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const active = TOUR_SCENES.find((s) => s.id === activeId) as TourScene;
  const isMissing = missing[activeId];

  function zoom(delta: number) {
    const scene = scenesRef.current[activeId];
    if (!scene) return;
    const view = scene.view();
    view.setFov(Math.min(Math.max(view.fov() + delta, 0.45), 1.7));
  }

  function resetView() {
    const scene = scenesRef.current[activeId];
    if (!scene) return;
    scene.lookTo({ yaw: 0, pitch: 0, fov: Math.PI / 2 }, { transitionDuration: 600 });
  }

  async function toggleFullscreen() {
    const wrap = stageRef.current;
    if (!wrap) return;
    if (!document.fullscreenElement) {
      await wrap.requestFullscreen();
      setFullscreen(true);
    } else {
      await document.exitFullscreen();
      setFullscreen(false);
    }
    viewerRef.current?.updateSize();
  }

  return (
    <section id="virtual-tour" className="bg-ink py-24 text-cream md:py-32">
      <div className="section-pad container-wide">
        <div className="mb-10 max-w-3xl md:mb-14">
          <p className="eyebrow">Sample 360° Tour</p>
          <h2 className="headline mt-4 text-5xl text-cream md:text-7xl">
            See Your New Home
            <span className="block italic text-bronze-light">Before You Move In</span>
          </h2>
          <p className="mt-5 max-w-xl text-lg text-cream/65">
            Walk through the rooms, common spaces and amenities from anywhere. Drag to look around — the view rotates automatically.
          </p>
          <p className="mt-3 text-sm text-bronze-light/80">{TOUR_DISCLAIMER}</p>
        </div>

        <div
          ref={stageRef}
          className="relative overflow-hidden rounded-[1.6rem] bg-stone shadow-[0_40px_80px_rgba(0,0,0,0.45)]"
        >
          <div className="relative aspect-[4/5] w-full sm:aspect-[16/10] lg:aspect-[16/9]">
            <div ref={containerRef} className="tour-viewer absolute inset-0 h-full w-full cursor-grab active:cursor-grabbing" />

            {(!ready || isMissing || error) && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-stone px-6 text-center">
                <p className="font-display text-3xl text-cream">
                  {error ? "Viewer unavailable" : isMissing ? "Panorama coming soon" : "Loading tour"}
                </p>
                <p className="mt-2 max-w-md text-sm text-cream/60">
                  {error ??
                    (isMissing
                      ? `Drop an equirectangular image at ${active.image} to enable this scene.`
                      : "Preparing the 360° walkthrough.")}
                </p>
              </div>
            )}

            <div className="pointer-events-none absolute left-4 top-4 z-20 rounded-full border border-white/15 bg-ink/55 px-3 py-1 text-[10px] tracking-[0.22em] text-cream/90 uppercase backdrop-blur">
              Sample 360° Tour
            </div>

            <div className="pointer-events-none absolute bottom-4 left-4 z-20 md:bottom-6 md:left-6">
              <p className="font-display text-3xl text-cream md:text-4xl">{active.name}</p>
            </div>

            <div className="absolute right-3 top-3 z-20 flex flex-col gap-2 md:right-4 md:top-4">
              <TourBtn label="Zoom in" onClick={() => zoom(-0.18)}>
                <Plus size={16} />
              </TourBtn>
              <TourBtn label="Zoom out" onClick={() => zoom(0.18)}>
                <Minus size={16} />
              </TourBtn>
              <TourBtn label="Reset view" onClick={resetView}>
                <RefreshCw size={16} />
              </TourBtn>
              <TourBtn label={fullscreen ? "Exit fullscreen" : "Fullscreen"} onClick={() => void toggleFullscreen()}>
                {fullscreen ? <Minimize size={16} /> : <Expand size={16} />}
              </TourBtn>
              <TourBtn
                label={autoRotate ? "Stop auto rotate" : "Auto rotate"}
                onClick={() => setAutoRotate((v) => !v)}
                active={autoRotate}
              >
                <RotateCw size={16} className={autoRotate ? "animate-spin [animation-duration:4s]" : ""} />
              </TourBtn>
            </div>

            <div className="absolute bottom-20 right-3 z-20 flex flex-col gap-2 md:bottom-24 md:right-4">
              <a
                href="#book"
                className="rounded-full bg-cream px-4 py-2 text-[11px] tracking-[0.16em] text-ink uppercase shadow-lg"
              >
                Book a Visit
              </a>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-white/20 bg-ink/70 px-4 py-2 text-[11px] tracking-[0.16em] text-cream uppercase backdrop-blur"
              >
                WhatsApp Us
              </a>
            </div>
          </div>

          <div className="no-scrollbar flex gap-2 overflow-x-auto border-t border-white/10 bg-ink/80 px-3 py-3 md:justify-center md:px-6">
            {TOUR_SCENES.map((scene) => {
              const isActive = scene.id === activeId;
              return (
                <button
                  key={scene.id}
                  type="button"
                  onClick={() => void switchScene(scene.id)}
                  className={`shrink-0 rounded-full px-4 py-2 text-[11px] tracking-[0.18em] uppercase transition ${
                    isActive ? "bg-cream text-ink" : "bg-white/5 text-cream/70 hover:bg-white/10 hover:text-cream"
                  }`}
                  aria-current={isActive ? "true" : undefined}
                >
                  {scene.name}
                </button>
              );
            })}
          </div>
        </div>

        <p className="mt-6 text-center text-sm text-cream/45">
          Prefer to see it in person?{" "}
          <a
            href={TOUR_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-bronze-light underline-offset-4 hover:underline"
          >
            Open location on Google Maps
          </a>
        </p>
      </div>
    </section>
  );
}

function TourBtn({
  children,
  label,
  onClick,
  active,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`flex h-10 w-10 items-center justify-center rounded-full border backdrop-blur transition ${
        active ? "border-bronze bg-bronze text-ink" : "border-white/15 bg-ink/55 text-cream hover:bg-ink/80"
      }`}
    >
      {children}
    </button>
  );
}
