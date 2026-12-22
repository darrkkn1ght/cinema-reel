import { directorProfile } from "@/data/director";
import { ViewfinderTakeHero } from "@/components/ViewfinderTakeHero";
import { PaperManifesto } from "@/components/PaperManifesto";
import { AsymmetricFilmGallery } from "@/components/AsymmetricFilmGallery";
import { ColorGradeSlider } from "@/components/ColorGradeSlider";
import { StudioCapabilitiesAndFinale } from "@/components/StudioCapabilitiesAndFinale";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#FAF7F0]">
      {/* Minimalist Awwwards Cinema Navigation */}
      <header className="fixed top-0 left-0 right-0 z-[100] border-b border-white/10 bg-[#0B0B0B]/80 backdrop-blur-md text-[#FAF7F0]">
        <div className="mx-auto flex h-18 max-w-[1360px] items-center justify-between px-5 sm:px-10">
          <a
            href="#"
            className="font-display text-lg sm:text-xl font-extrabold uppercase tracking-[-0.03em] text-[#FAF7F0]"
          >
            {directorProfile.fullName}
            <span className="text-[#FF2424]">.</span>
          </a>

          <nav className="hidden md:flex items-center gap-9 text-xs font-bold uppercase tracking-[0.2em] text-white/65">
            <a href="#selected-work" className="hover:text-white transition-colors">
              Work
            </a>
            <a href="#color-craft" className="hover:text-white transition-colors">
              Color
            </a>
            <a href="#capabilities" className="hover:text-white transition-colors">
              Studio
            </a>
            <a href="#book" className="hover:text-white transition-colors">
              Contact
            </a>
          </nav>

          <a
            href={`mailto:${directorProfile.bookingEmail}?subject=Film%20Commission%20Inquiry`}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#FAF7F0] hover:text-[#FF2424] transition-colors"
          >
            <span className="h-2 w-2 rounded-full bg-[#FF2424] animate-pulse" />
            Book a Shoot
          </a>
        </div>
      </header>

      <main>
        {/* ACT I: Framed 16:9 Viewfinder Take Switcher -> Scroll Expands to Full-Bleed */}
        <ViewfinderTakeHero />

        {/* ACT II: Hard-Cut to Warm Archival Paper Manifesto + Inline Film Windows */}
        <PaperManifesto />

        {/* ACT III: Asymmetric Staggered Editorial Film Gallery on Warm Paper */}
        <AsymmetricFilmGallery />

        {/* ACT IV: Dark Screening Room Color Grade + Live Auto-Sweep Playhead */}
        <ColorGradeSlider />

        {/* ACT V: Spacious Warm Paper Studio Capabilities + Bold Dark Finale */}
        <StudioCapabilitiesAndFinale />
      </main>

      {/* Clean Editorial Footer */}
      <footer className="border-t border-[#0B0B0B]/10 bg-[#FAF7F0] py-10 text-[#6E6A63]">
        <div className="mx-auto flex max-w-[1360px] flex-col sm:flex-row items-center justify-between gap-4 px-5 sm:px-10 text-sm">
          <p className="font-display text-lg font-extrabold uppercase text-[#0B0B0B]">
            {directorProfile.fullName}
            <span className="text-[#FF2424]">.</span>
          </p>
          <p>
            © {new Date().getFullYear()} {directorProfile.fullName} Studio · All
            Rights Reserved
          </p>
        </div>
      </footer>
    </div>
  );
}
