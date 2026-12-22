"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Play, X } from "lucide-react";
import { directorProfile, type FilmCut } from "@/data/director";

gsap.registerPlugin(ScrollTrigger);

function FilmPreviewMedia({ cut }: { cut: FilmCut }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);

  const handleEnter = () => {
    setHovered(true);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    }
  };

  const handleLeave = () => {
    setHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
    }
  };

  return (
    <div
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="relative h-full w-full overflow-hidden"
    >
      <img
        src={cut.still}
        alt={cut.title}
        className={`stagger-img h-full w-full object-cover transition-opacity duration-500 will-change-transform ${
          hovered && cut.videoUrl ? "opacity-0" : "opacity-100"
        }`}
      />
      {cut.videoUrl && (
        <video
          ref={videoRef}
          src={cut.videoUrl}
          poster={cut.still}
          muted
          loop
          playsInline
          preload="none"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            hovered ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        />
      )}
    </div>
  );
}

export function AsymmetricFilmGallery() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedCut, setSelectedCut] = useState<FilmCut | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".stagger-film-card");
      cards.forEach((card) => {
        const frame = card.querySelector(".stagger-frame");
        const img = card.querySelector(".stagger-img");

        if (frame) {
          gsap.fromTo(
            frame,
            { clipPath: "inset(0% 0% 100% 0%)", y: 36 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              y: 0,
              duration: 1.05,
              ease: "power4.out",
              scrollTrigger: {
                trigger: card,
                start: "top 84%",
                once: true,
              },
            }
          );
        }

        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -6, scale: 1.12 },
            {
              yPercent: 6,
              scale: 1.12,
              ease: "none",
              scrollTrigger: {
                trigger: card,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const cuts = directorProfile.cuts;
  const pairs: [FilmCut, FilmCut | undefined][] = [];
  for (let i = 0; i < cuts.length; i += 2) {
    pairs.push([cuts[i], cuts[i + 1]]);
  }

  return (
    <>
      <section
        ref={sectionRef}
        id="selected-work"
        className="w-full bg-[#FAF7F0] text-[#0B0B0B] pb-32 sm:pb-44"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-10">
          {/* Editorial Section Header */}
          <div className="mb-16 sm:mb-24 flex flex-col sm:flex-row sm:items-end justify-between gap-6 border-t border-[#0B0B0B]/12 pt-12">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#FF2424]">
                Selected Works · 2025—2026
              </p>
              <h2 className="font-display mt-3 text-5xl sm:text-7xl font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-[#0B0B0B]">
                Selected<span className="text-[#FF2424]">.</span>
              </h2>
            </div>
            <p className="max-w-xs text-sm sm:text-base leading-relaxed text-[#6E6A63]">
              Hover any frame for a live silent reel preview. Click to screen
              the full cut with camera optics and grade specs.
            </p>
          </div>

          {/* Asymmetric Staggered 2-Column Gallery */}
          <div className="space-y-24 sm:space-y-36">
            {pairs.map(([first, second], pairIdx) => {
              const reversed = pairIdx % 2 === 1;
              return (
                <div
                  key={first.id}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start"
                >
                  {/* Wide 16:9 Cinema Frame (7 cols) */}
                  <article
                    className={`stagger-film-card lg:col-span-7 ${
                      reversed ? "lg:order-2" : ""
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedCut(first)}
                      className="stagger-frame group relative block w-full overflow-hidden bg-[#0B0B0B] text-left cursor-pointer will-change-transform"
                    >
                      <div className="aspect-[16/10] w-full overflow-hidden">
                        <FilmPreviewMedia cut={first} />
                      </div>

                      <span className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 border-t border-l border-white/0 transition-colors duration-300 group-hover:border-white/75" />
                      <span className="pointer-events-none absolute top-3.5 right-3.5 h-4 w-4 border-t border-r border-white/0 transition-colors duration-300 group-hover:border-white/75" />
                      <span className="pointer-events-none absolute bottom-3.5 left-3.5 h-4 w-4 border-b border-l border-white/0 transition-colors duration-300 group-hover:border-white/75" />
                      <span className="pointer-events-none absolute bottom-3.5 right-3.5 h-4 w-4 border-b border-r border-white/0 transition-colors duration-300 group-hover:border-white/75" />

                      <div className="pointer-events-none absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#FF2424] text-white opacity-0 shadow-xl transition-all duration-300 group-hover:opacity-100">
                        <Play className="h-5 w-5 fill-current translate-x-0.5" />
                      </div>
                    </button>

                    <div className="mt-5 flex items-start justify-between gap-4">
                      <div>
                        <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#0B0B0B]">
                          {first.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-[#6E6A63]">
                          {first.client} — {first.category}
                        </p>
                      </div>
                      <div className="text-right text-xs font-bold uppercase tracking-[0.14em] text-[#6E6A63]">
                        <p className="text-[#0B0B0B]">{first.year}</p>
                        <p className="mt-0.5">{first.duration}</p>
                      </div>
                    </div>
                  </article>

                  {/* Offset Portrait / Editorial Frame (5 cols) */}
                  {second && (
                    <article
                      className={`stagger-film-card lg:col-span-5 lg:mt-24 ${
                        reversed ? "lg:order-1" : ""
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedCut(second)}
                        className="stagger-frame group relative block w-full overflow-hidden bg-[#0B0B0B] text-left cursor-pointer will-change-transform"
                      >
                        <div className="aspect-[4/4.6] w-full overflow-hidden">
                          <FilmPreviewMedia cut={second} />
                        </div>

                        <span className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 border-t border-l border-white/0 transition-colors duration-300 group-hover:border-white/75" />
                        <span className="pointer-events-none absolute top-3.5 right-3.5 h-4 w-4 border-t border-r border-white/0 transition-colors duration-300 group-hover:border-white/75" />
                        <span className="pointer-events-none absolute bottom-3.5 left-3.5 h-4 w-4 border-b border-l border-white/0 transition-colors duration-300 group-hover:border-white/75" />
                        <span className="pointer-events-none absolute bottom-3.5 right-3.5 h-4 w-4 border-b border-r border-white/0 transition-colors duration-300 group-hover:border-white/75" />

                        <div className="pointer-events-none absolute bottom-4 right-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#FF2424] text-white opacity-0 shadow-xl transition-all duration-300 group-hover:opacity-100">
                          <Play className="h-5 w-5 fill-current translate-x-0.5" />
                        </div>
                      </button>

                      <div className="mt-5 flex items-start justify-between gap-4">
                        <div>
                          <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.02em] text-[#0B0B0B]">
                            {second.title}
                          </h3>
                          <p className="mt-1 text-sm font-medium text-[#6E6A63]">
                            {second.client} — {second.category}
                          </p>
                        </div>
                        <div className="text-right text-xs font-bold uppercase tracking-[0.14em] text-[#6E6A63]">
                          <p className="text-[#0B0B0B]">{second.year}</p>
                          <p className="mt-0.5">{second.duration}</p>
                        </div>
                      </div>
                    </article>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Full-Screen Film Screening Modal with Real HTML5 Video Player */}
      <AnimatePresence>
        {selectedCut && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCut(null)}
            className="fixed inset-0 z-[150] flex items-center justify-center bg-black/88 p-4 sm:p-8 backdrop-blur-sm overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden bg-[#FAF7F0] text-[#0B0B0B] shadow-2xl my-auto"
            >
              <div className="relative aspect-[16/9] w-full bg-black">
                {selectedCut.videoUrl ? (
                  <video
                    key={selectedCut.videoUrl}
                    src={selectedCut.videoUrl}
                    poster={selectedCut.still}
                    controls
                    autoPlay
                    playsInline
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <img
                    src={selectedCut.still}
                    alt={selectedCut.title}
                    className="h-full w-full object-cover"
                  />
                )}
                <button
                  type="button"
                  onClick={() => setSelectedCut(null)}
                  aria-label="Close modal"
                  className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0B0B0B] shadow-lg hover:bg-[#FF2424] hover:text-white transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-10">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#FF2424]">
                  {selectedCut.category} · {selectedCut.client} ·{" "}
                  {selectedCut.year}
                </p>

                <h3 className="font-display mt-3 text-3xl sm:text-4xl font-extrabold tracking-[-0.03em]">
                  {selectedCut.title}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-[#6E6A63]">
                  {selectedCut.synopsis}
                </p>

                <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-6 border-t border-[#0B0B0B]/12 pt-6">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#6E6A63]">
                      Role
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {selectedCut.roles.join(", ")}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#6E6A63]">
                      Camera
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {selectedCut.camera}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#6E6A63]">
                      Optics
                    </p>
                    <p className="mt-1 text-sm font-semibold">
                      {selectedCut.lens}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#6E6A63]">
                      Color Grade
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#FF2424]">
                      {selectedCut.grade}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
