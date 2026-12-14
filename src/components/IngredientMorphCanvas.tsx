import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export const IngredientMorphCanvas: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const mediaBoxRef = useRef<HTMLDivElement | null>(null);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  // Changing the query string restarts the animated WebP from Frame 1 when entering view
  const [webpSrc, setWebpSrc] = useState<string>('/sequence/morph.webp');

  useGSAP(
    () => {
      gsap.from('.craft-header', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
      });

      // Pin section & add smooth scroll-linked zoom/tilt while morph.webp plays
      gsap.fromTo(
        mediaBoxRef.current,
        { scale: 0.92, rotationY: -8 },
        {
          scale: 1.04,
          rotationY: 8,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: '+=160%',
            pin: true,
            scrub: 0.6,
            onEnter: () => {
              // Restart animated WebP from frame 1 when user reaches this section
              setWebpSrc(`/sequence/morph.webp?play=${Date.now()}`);
            },
            onUpdate: (self) => {
              setScrollProgress(Math.round(self.progress * 100));
            },
          },
        }
      );
    },
    { scope: sectionRef }
  );

  const stageLabel =
    scrollProgress < 35
      ? '01. Raw Organic Elements — 72% Cacao, Cream & Berries'
      : scrollProgress < 75
        ? '02. Emulsifying & Tempering — Velvet Ganache Fusion'
        : '03. The Finished Masterpiece — Ready for Presentation';

  return (
    <section
      id="craft"
      ref={sectionRef}
      style={{ perspective: '1200px' }}
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-6 py-16 bg-[#140B07] border-y border-[#F5E6D3]/10 overflow-hidden"
    >
      <div className="craft-header text-center max-w-2xl z-10 mb-6">
        <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">
          Interactive Alchemy
        </span>
        <h2 className="mt-2 font-serif text-3xl sm:text-5xl text-[#F5E6D3]">
          From Raw Elements to <span className="italic text-[#D4AF37]">Edible Art</span>
        </h2>
      </div>

      {/* Animated WebP Stage (scale-[1.18] crops out corner AI watermarks) */}
      <div
        ref={mediaBoxRef}
        className="relative w-full max-w-[540px] aspect-square rounded-3xl overflow-hidden border border-[#D4AF37]/25 bg-[#1A0E09] shadow-2xl flex items-center justify-center will-change-transform"
      >
        <img
          src={webpSrc}
          alt="Ingredients transforming into chocolate ganache cake"
          className="w-full h-full object-cover scale-[1.18] select-none pointer-events-none"
        />

        {/* Radial vignette to blend edges seamlessly into the espresso background */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: 'radial-gradient(circle, transparent 58%, #140B07 98%)',
          }}
        />
      </div>

      {/* Progress Bar & Stage Caption */}
      <div className="mt-6 z-10 w-full max-w-md text-center">
        <p className="text-xs sm:text-sm font-medium tracking-wider text-[#D4AF37] mb-3">
          {stageLabel}
        </p>
        <div className="w-full h-1.5 bg-[#24130C] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#8C6239] via-[#D4AF37] to-[#F5E6D3] transition-all duration-75"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </div>
    </section>
  );
};