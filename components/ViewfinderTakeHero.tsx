"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Play, X } from "lucide-react";
import { directorProfile } from "@/data/director";

gsap.registerPlugin(ScrollTrigger);

const TAKES = [
  {
    id: "01",
    label: "Nocturne",
    still: "/stills/hero-reel.jpg",
    video: "/videos/take-01.mp4",
    duration: "01:48",
    client: "2026 Master Showreel",
  },
  {
    id: "02",
    label: "Crimson Pulse",
    still: "/stills/cut-music.jpg",
    video: "/videos/take-02.mp4",
    duration: "03:42",
    client: "Temson / Starlight",
  },
  {
    id: "03",
    label: "Velvet Engine",
    still: "/stills/cut-commercial.jpg",
    video: "/videos/take-03.mp4",
    duration: "01:05",
    client: "Veloce Motors",
  },
  {
    id: "04",
    label: "Golden Hour",
    still: "/stills/cut-doc.jpg",
    video: "/videos/take-04.mp4",
    duration: "04:18",
    client: "Lagos Ballet House",
  },
];

export function ViewfinderTakeHero() {
  const wrapRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const monitorRef = useRef<HTMLDivElement>(null);
  const wordTopRef = useRef<HTMLDivElement>(null);
  const wordBotRef = useRef<HTMLDivElement>(null);

  const [activeTake, setActiveTake] = useState(0);
  const [flash, setFlash] = useState(false);
  const [reelOpen, setReelOpen] = useState(false);

  const switchTake = (index: number) => {
    if (index === activeTake) return;
    setFlash(true);
    setActiveTake(index);
    setTimeout(() => setFlash(false), 140);
  };

  // Keyboard shortcuts 1-4 to hard-cut between takes like a real NLE switcher
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key >= "1" && e.key <= "4") {
        switchTake(Number(e.key) - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeTake]);

  // GSAP ScrollTrigger: Pinned centered 16:9 viewfinder expands to full-bleed cinema on scroll
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !wrapRef.current || !monitorRef.current) return;

    const ctx = gsap.context(() => {
      // Initial crisp masked title entry
      gsap.from(".take-hero-word", {
        yPercent: 110,
        duration: 1.0,
        ease: "power4.out",
        stagger: 0.12,
        delay: 0.15,
      });

      // Scroll-scrubbed expansion from framed viewfinder -> 100vw full-bleed cinema
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.35,
        },
      });

      tl.to(
        monitorRef.current,
        {
          scale: 1.48,
          ease: "none",
        },
        0
      )
        .to(
          wordTopRef.current,
          {
            xPercent: -24,
            yPercent: -35,
            opacity: 0,
            ease: "none",
          },
          0
        )
        .to(
          wordBotRef.current,
          {
            xPercent: 24,
            yPercent: 35,
            opacity: 0,
            ease: "none",
          },
          0
        );
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  const current = TAKES[activeTake];

  return (
    <>
      <section
        ref={wrapRef}
        className="relative h-[185vh] w-full bg-[#0B0B0B] text-[#FAF7F0]"
      >
        <div
          ref={stageRef}
          className="sticky top-0 flex h-screen w-full flex-col justify-between overflow-hidden px-5 sm:px-10 pt-24 pb-7"
        >
          {/* Center Stage: Framed 16:9 Viewfinder Monitor + Diagonally Overlapping Giant Type */}
          <div className="relative flex flex-1 items-center justify-center">
            {/* Diagonal Top-Left Monumental Word */}
            <div
              ref={wordTopRef}
              className="pointer-events-none absolute top-[6%] sm:top-[8%] left-0 sm:left-[2%] z-30 overflow-hidden will-change-transform"
            >
              <h1 className="take-hero-word font-display text-[clamp(3.3rem,12vw,10.5rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.04em] text-[#FAF7F0]">
                STORIES
              </h1>
            </div>

            {/* Centered 16:9 Cinema Monitor (Expands to Full-Bleed on Scroll) */}
            <div
              ref={monitorRef}
              className="relative z-20 w-[86vw] sm:w-[68vw] max-w-[920px] aspect-[16/9] bg-black will-change-transform"
            >
              {/* Hairline Camera Viewfinder Corner Brackets */}
              <span className="pointer-events-none absolute -top-2.5 -left-2.5 h-5 w-5 border-t border-l border-[#FAF7F0]/55 z-30" />
              <span className="pointer-events-none absolute -top-2.5 -right-2.5 h-5 w-5 border-t border-r border-[#FAF7F0]/55 z-30" />
              <span className="pointer-events-none absolute -bottom-2.5 -left-2.5 h-5 w-5 border-b border-l border-[#FAF7F0]/55 z-30" />
              <span className="pointer-events-none absolute -bottom-2.5 -right-2.5 h-5 w-5 border-b border-r border-[#FAF7F0]/55 z-30" />

              <button
                type="button"
                onClick={() => setReelOpen(true)}
                aria-label="Play Showreel"
                className="group relative block h-full w-full overflow-hidden bg-black cursor-pointer"
              >
                <video
                  key={current.video}
                  src={current.video}
                  poster={current.still}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />

                {/* Subtle shutter flash on take cut */}
                <div
                  className={`pointer-events-none absolute inset-0 bg-white transition-opacity duration-150 ${
                    flash ? "opacity-30" : "opacity-0"
                  }`}
                />

                <div className="absolute inset-0 bg-black/20 transition-colors duration-300 group-hover:bg-black/35" />

                {/* Subtle Center Crosshair + Play Trigger */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-full border border-white/40 bg-black/35 text-white backdrop-blur-sm transition-all duration-300 group-hover:scale-110 group-hover:border-[#FF2424] group-hover:bg-[#FF2424]">
                    <Play className="h-6 w-6 fill-current translate-x-0.5" />
                  </div>
                </div>

                {/* Bottom-Left Monitor Take Readout (unobstructed by diagonal STORIES type) */}
                <div className="pointer-events-none absolute bottom-3.5 left-4 flex items-center gap-2 text-[11px] font-semibold tracking-[0.16em] uppercase text-white/85">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#FF2424]" />
                  <span>
                    Take {current.id} — {current.label}
                  </span>
                </div>
                <div className="pointer-events-none absolute top-3.5 right-4 text-[11px] font-semibold tracking-[0.16em] uppercase text-white/65">
                  {current.duration}
                </div>
              </button>
            </div>

            {/* Diagonal Bottom-Right Monumental Word */}
            <div
              ref={wordBotRef}
              className="pointer-events-none absolute bottom-[6%] sm:bottom-[8%] right-0 sm:right-[2%] z-30 overflow-hidden will-change-transform"
            >
              <p className="take-hero-word font-display text-[clamp(3.3rem,12vw,10.5rem)] font-extrabold uppercase leading-[0.84] tracking-[-0.04em] text-[#FAF7F0]">
                IN MOTION<span className="text-[#FF2424]">.</span>
              </p>
            </div>
          </div>

          {/* Bottom Interactive Take Switcher Bar (Inspired by Awwwards NLE transport) */}
          <div className="relative z-40 mx-auto flex w-full max-w-[1320px] flex-wrap items-center justify-between gap-4 border-t border-white/12 pt-4">
            <div className="flex items-center gap-2 sm:gap-6">
              {TAKES.map((take, idx) => {
                const isActive = idx === activeTake;
                return (
                  <button
                    key={take.id}
                    type="button"
                    onClick={() => switchTake(idx)}
                    className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                      isActive
                        ? "text-[#FAF7F0]"
                        : "text-white/40 hover:text-white/80"
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full transition-colors ${
                        isActive ? "bg-[#FF2424]" : "bg-white/25"
                      }`}
                    />
                    <span>{take.id}</span>
                    <span className="hidden sm:inline">{take.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-6 text-xs font-medium tracking-[0.14em] uppercase text-white/50">
              <span className="hidden md:inline">Press 1–4 to cut takes</span>
              <span className="text-[#FAF7F0]/80">Scroll to Expand ↓</span>
            </div>
          </div>
        </div>
      </section>

      {/* Full-Screen Showreel Modal */}
      <AnimatePresence>
        {reelOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setReelOpen(false)}
            className="fixed inset-0 z-[150] flex items-center justify-center bg-black/92 p-4 sm:p-10 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl overflow-hidden bg-[#0D0D0F] text-white shadow-2xl border border-white/15"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
                <p className="font-display text-lg font-bold">
                  {directorProfile.fullName} — {current.label} ({current.client})
                </p>
                <button
                  type="button"
                  onClick={() => setReelOpen(false)}
                  aria-label="Close showreel"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 hover:bg-[#FF2424] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="relative aspect-video w-full bg-black">
                <video
                  key={`modal-${current.video}`}
                  src={current.video}
                  poster={current.still}
                  controls
                  autoPlay
                  playsInline
                  className="h-full w-full object-cover"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
