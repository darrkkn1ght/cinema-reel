"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { directorProfile } from "@/data/director";

gsap.registerPlugin(ScrollTrigger);

export function PaperManifesto() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      // Scroll-scrubbed word-by-word illumination (inspired by Awwwards Pro Art Films)
      gsap.fromTo(
        ".manifesto-word",
        { opacity: 0.16 },
        {
          opacity: 1,
          stagger: 0.08,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 72%",
            end: "center 45%",
            scrub: 0.4,
          },
        }
      );

      // Inline cinema windows expand slightly as they enter view
      gsap.from(".inline-still", {
        scaleX: 0.4,
        opacity: 0,
        duration: 0.85,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 68%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#FAF7F0] text-[#0B0B0B] py-32 sm:py-48"
    >
      <div className="mx-auto max-w-[1320px] px-5 sm:px-10">
        <div className="mb-10 flex items-center justify-between border-b border-[#0B0B0B]/12 pb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#6E6A63]">
          <span>{directorProfile.fullName} — Director&apos;s Statement</span>
          <span className="text-[#FF2424]">{directorProfile.location}</span>
        </div>

        {/* Monumental Editorial Statement with Inline Cinema Frames */}
        <h2 className="font-display text-[clamp(2.4rem,6.4vw,5.8rem)] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#0B0B0B]">
          <span className="manifesto-word">We </span>
          <span className="manifesto-word">don&apos;t </span>
          <span className="manifesto-word">just </span>
          <span className="inline-still inline-block align-middle mx-1.5 sm:mx-3 h-[0.72em] w-[1.45em] overflow-hidden bg-black">
            <video
              src="/videos/take-02.mp4"
              poster="/stills/cut-music.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            />
          </span>
          <span className="manifesto-word">capture </span>
          <span className="manifesto-word">moments. </span>
          <span className="manifesto-word">We </span>
          <span className="manifesto-word">direct </span>
          <span className="inline-still inline-block align-middle mx-1.5 sm:mx-3 h-[0.72em] w-[1.45em] overflow-hidden bg-black">
            <video
              src="/videos/take-03.mp4"
              poster="/stills/cut-commercial.jpg"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              className="h-full w-full object-cover"
            />
          </span>
          <span className="manifesto-word text-[#FF2424]">cinema </span>
          <span className="manifesto-word">that </span>
          <span className="manifesto-word">lingers.</span>
        </h2>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <p className="md:col-span-5 text-base sm:text-lg leading-relaxed text-[#6E6A63]">
            {directorProfile.tagline}
          </p>
          <div className="md:col-span-7 flex flex-wrap gap-x-10 gap-y-4 md:justify-end text-xs font-bold uppercase tracking-[0.18em] text-[#0B0B0B]">
            <span>Commercials</span>
            <span>Music Films</span>
            <span>Brand Campaigns</span>
            <span>35mm Finishing</span>
          </div>
        </div>
      </div>
    </section>
  );
}
