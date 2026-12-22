"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MoveHorizontal } from "lucide-react";
import { directorProfile } from "@/data/director";

gsap.registerPlugin(ScrollTrigger);

export function ColorGradeSlider() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameWrapRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const userInteractedRef = useRef(false);

  const [position, setPosition] = useState(24);
  const [dragging, setDragging] = useState(false);

  // GSAP Screening Room entrance + automatic theatrical playhead sweep on scroll
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(frameWrapRef.current, {
        scale: 0.94,
        y: 40,
        opacity: 0,
        duration: 0.95,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      // Theatrical demo sweep: 24% -> 72% -> 50% when scrolled into view
      const proxy = { val: 24 };
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 65%",
          once: true,
        },
      });

      tl.to(proxy, {
        val: 72,
        duration: 1.25,
        ease: "power2.inOut",
        onUpdate: () => {
          if (!userInteractedRef.current) setPosition(proxy.val);
        },
      }).to(proxy, {
        val: 50,
        duration: 0.85,
        ease: "power2.out",
        onUpdate: () => {
          if (!userInteractedRef.current) setPosition(proxy.val);
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const updateFromClientX = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  };

  return (
    <section
      ref={sectionRef}
      id="color-craft"
      className="w-full bg-[#070709] text-white py-28 sm:py-40"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-10">
        <div className="mb-14 sm:mb-20 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF2424]">
              DaVinci Resolve · 35mm Finishing
            </p>
            <h2 className="font-display mt-3 text-4xl sm:text-6xl font-extrabold tracking-[-0.03em] text-white">
              Before &amp; after
              <br />
              the grade.
            </h2>
          </div>
          <p className="max-w-sm text-base leading-relaxed text-white/65">
            Drag the red playhead across the frame to compare flat S-Log3 RAW
            footage against our final Kodak 2383 theatrical grade.
          </p>
        </div>

        <div ref={frameWrapRef} className="will-change-transform">
          <div
            ref={containerRef}
            onPointerDown={(e) => {
              userInteractedRef.current = true;
              setDragging(true);
              e.currentTarget.setPointerCapture(e.pointerId);
              updateFromClientX(e.clientX);
            }}
            onPointerMove={(e) => {
              if (!dragging) return;
              updateFromClientX(e.clientX);
            }}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
            className="relative aspect-[16/10] sm:aspect-[21/10] w-full select-none touch-none overflow-hidden rounded-[24px] bg-black shadow-[0_32px_90px_rgba(0,0,0,0.85)] border border-white/10 cursor-ew-resize"
          >
            {/* Graded Layer */}
            <img
              src={directorProfile.colorGradeFeature.still}
              alt="Final graded 35mm film frame"
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover kodak-graded"
            />

            {/* Raw Layer */}
            <div
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
              className="absolute inset-0"
            >
              <img
                src={directorProfile.colorGradeFeature.still}
                alt="Ungraded camera RAW frame"
                draggable={false}
                className="h-full w-full object-cover slog3-raw"
              />
            </div>

            {/* Cinema Red Playhead Divider */}
            <div
              style={{ left: `${position}%` }}
              className="pointer-events-none absolute top-0 bottom-0 w-[3px] -translate-x-1/2 bg-[#FF2424] shadow-[0_0_20px_rgba(255,36,36,0.75)]"
            >
              <div className="absolute top-1/2 left-1/2 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#FF2424] text-white shadow-xl">
                <MoveHorizontal className="h-5 w-5" />
              </div>
            </div>

            {/* Clean Labels */}
            <div className="pointer-events-none absolute top-5 left-5 rounded-md bg-black/70 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white/85 backdrop-blur-md">
              S-Log3 RAW
            </div>
            <div className="pointer-events-none absolute top-5 right-5 rounded-md bg-[#FF2424] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-white shadow-md">
              Kodak 2383 Graded
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
