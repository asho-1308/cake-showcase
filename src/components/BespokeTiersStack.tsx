import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { CheckCircle2, Layers } from 'lucide-react';
import { StudioAsset } from './StudioAsset';

gsap.registerPlugin(ScrollTrigger);

export const BespokeTiersStack: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const topTierRef = useRef<HTMLDivElement | null>(null);
  const midTierRef = useRef<HTMLDivElement | null>(null);
  const botTierRef = useRef<HTMLDivElement | null>(null);
  const [assemblyPct, setAssemblyPct] = useState<number>(0);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=180%',
          pin: true,
          scrub: 0.7,
          onUpdate: (self) => {
            setAssemblyPct(Math.round(self.progress * 100));
          },
        },
      });

      // Wide, unmistakable starting offsets that travel inward and lock into a stacked cake
      tl.fromTo(
        botTierRef.current,
        { y: 150, x: -36, rotationZ: -5, scale: 0.88, opacity: 0.55 },
        { y: 0, x: 0, rotationZ: 0, scale: 1, opacity: 1, duration: 0.45, ease: 'power2.out' },
        0
      )
        .fromTo(
          midTierRef.current,
          { y: -130, x: 48, rotationZ: 7, scale: 0.84, opacity: 0.45 },
          { y: 0, x: 0, rotationZ: 0, scale: 1, opacity: 1, duration: 0.45, ease: 'power2.out' },
          0.25
        )
        .fromTo(
          topTierRef.current,
          { y: -240, x: -42, rotationZ: -8, scale: 0.78, opacity: 0.35 },
          { y: 0, x: 0, rotationZ: 0, scale: 1, opacity: 1, duration: 0.5, ease: 'power2.out' },
          0.5
        );
    },
    { scope: sectionRef }
  );

  const tierStatus =
    assemblyPct < 30
      ? 'Stage 1: Positioning 12" Foundation Tier'
      : assemblyPct < 65
        ? 'Stage 2: Lowering 9" Center Tier'
        : assemblyPct < 95
          ? 'Stage 3: Docking 6" Crown Tier'
          : 'Complete: 3-Tier Bespoke Cake Assembled';

  return (
    <section
      id="tiers"
      ref={sectionRef}
      className="min-h-screen py-20 px-6 md:px-16 bg-[#190E09] border-y border-[#F5E6D3]/10 overflow-hidden flex items-center"
    >
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        {/* Left: High-Visibility Stacking Cake Stage */}
        <div className="relative flex flex-col items-center justify-center min-h-[460px] sm:min-h-[540px] rounded-3xl border border-[#D4AF37]/15 bg-[#140B07]/60 p-6">
          <div className="pointer-events-none absolute inset-0 bg-radial from-[#D4AF37]/15 via-transparent to-transparent blur-2xl" />

          {/* Top Badge */}
          <div className="relative z-40 mb-4 inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#D4AF37]/30 bg-[#24130C]/90 text-[11px] uppercase tracking-widest text-[#D4AF37]">
            <Layers className="w-3.5 h-3.5" />
            {tierStatus} ({assemblyPct}%)
          </div>

          {/* Top Tier (6-inch) */}
          <div
            ref={topTierRef}
            className="relative z-30 w-36 sm:w-44 -mb-6 sm:-mb-8 will-change-transform"
          >
            <StudioAsset
              src="/images/tier-top.png"
              alt="Top Tier 6-inch"
              label="tier-top.png (6 in)"
              className="w-full h-auto drop-shadow-[0_18px_22px_rgba(0,0,0,0.85)]"
            />
          </div>

          {/* Middle Tier (9-inch) */}
          <div
            ref={midTierRef}
            className="relative z-20 w-52 sm:w-64 -mb-7 sm:-mb-9 will-change-transform"
          >
            <StudioAsset
              src="/images/tier-middle.png"
              alt="Middle Tier 9-inch"
              label="tier-middle.png (9 in)"
              className="w-full h-auto drop-shadow-[0_22px_26px_rgba(0,0,0,0.9)]"
            />
          </div>

          {/* Bottom Tier (12-inch) */}
          <div
            ref={botTierRef}
            className="relative z-10 w-68 sm:w-80 will-change-transform"
          >
            <StudioAsset
              src="/images/tier-bottom.png"
              alt="Bottom Tier 12-inch"
              label="tier-bottom.png (12 in)"
              className="w-full h-auto drop-shadow-[0_28px_35px_rgba(0,0,0,0.95)]"
            />
          </div>
        </div>

        {/* Right: Bespoke Architecture Story */}
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">
            Architectural Patisserie
          </span>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl text-[#F5E6D3] leading-tight">
            Engineered Tier by <span className="italic text-[#D4AF37]">Delicate Tier</span>
          </h2>
          <p className="mt-6 text-base text-[#F5E6D3]/75 leading-relaxed">
            Whether an intimate two-tier celebration or a five-tier gallery centerpiece, each level
            can be customized with distinct sponge profiles, Swiss meringue buttercreams, and
            hand-sculpted sugar florals.
          </p>

          <ul className="mt-8 space-y-4 text-sm text-[#F5E6D3]/85">
            {[
              '6", 9", and 12" structural tiers serving 45 to 140 guests',
              'Mix-and-match flavor pairings across every individual tier',
              'Complimentary private tasting box for weddings & milestone events',
              'White-glove climate-controlled venue delivery & on-site assembly',
            ].map((point) => (
              <li key={point} className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};