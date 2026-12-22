"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Mail } from "lucide-react";
import { directorProfile } from "@/data/director";

gsap.registerPlugin(ScrollTrigger);

export function StudioCapabilitiesAndFinale() {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced || !wrapRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".cap-card", {
        y: 36,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#capabilities",
          start: "top 78%",
          once: true,
        },
      });

      gsap.from(".finale-card", {
        scale: 0.95,
        y: 44,
        opacity: 0,
        duration: 0.95,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#book",
          start: "top 82%",
          once: true,
        },
      });
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef}>
      {/* ACT IV: Spacious Crisp White Studio Capabilities */}
      <section id="capabilities" className="w-full bg-[#FAF7F0] py-28 sm:py-40">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-14">
            <div className="lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF2424]">
                Studio Capabilities
              </p>
              <h2 className="font-display mt-3 text-4xl sm:text-5xl font-extrabold leading-[1.02] tracking-[-0.03em] text-[#0D0D0F]">
                From first treatment to final master.
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#5C5C64]">
                End-to-end commercial direction, cinematography, editing, and
                35mm color finishing built for brands and artists who care about
                every frame.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {directorProfile.services.map((service) => (
                <div
                  key={service.title}
                  className="cap-card rounded-3xl bg-white p-8 shadow-[0_10px_35px_rgba(13,13,15,0.04)] border border-[#0D0D0F]/6"
                >
                  <span className="font-display text-sm font-extrabold text-[#FF2424]">
                    {service.code}
                  </span>
                  <h3 className="font-display mt-3 text-2xl font-bold tracking-tight text-[#0D0D0F]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#5C5C64]">
                    {service.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ACT V: Bold Dark Cinema Commission Finale */}
      <section
        id="book"
        className="w-full bg-[#FAF7F0] px-5 sm:px-10 pb-20 sm:pb-28"
      >
        <div className="finale-card mx-auto max-w-[1320px] rounded-[36px] bg-[#070709] px-7 py-20 sm:px-16 sm:py-28 text-white shadow-[0_32px_90px_rgba(7,7,9,0.2)] will-change-transform">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#FF2424]">
              Available for 2026 Commissions · {directorProfile.location}
            </p>
            <h2 className="font-display mt-4 text-4xl sm:text-6xl md:text-7xl font-extrabold leading-[0.96] tracking-[-0.04em]">
              Ready to direct your next film?
            </h2>
            <p className="mt-6 max-w-xl text-base sm:text-lg leading-relaxed text-white/75">
              Reach out with your concept, timeline, or campaign brief. Direct
              bookings and agency representation inquiries welcome.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${directorProfile.bookingEmail}?subject=Film%20Commission%20Inquiry`}
                className="inline-flex items-center gap-2.5 rounded-full bg-[#FF2424] px-8 py-4 text-sm font-bold text-white transition-transform hover:scale-[1.03]"
              >
                <Mail className="h-4 w-4" />
                Start a Conversation
                <ArrowUpRight className="h-4 w-4" />
              </a>

              {directorProfile.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-4 text-sm font-semibold text-white transition-colors hover:border-white"
                >
                  {social.name}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
