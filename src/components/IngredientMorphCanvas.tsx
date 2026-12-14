import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Sparkles } from 'lucide-react';
import { StudioAsset } from './StudioAsset';

gsap.registerPlugin(ScrollTrigger);

const ORBIT_NODES = [
  {
    src: '/images/flavor-pistachio.png',
    label: 'flavor-pistachio.png',
    alt: 'Pistachio element',
    tag: 'Pistachio & Rose',
    startX: -230,
    startY: -130,
    startRot: -28,
  },
  {
    src: '/images/flavor-caramel.png',
    label: 'flavor-caramel.png',
    alt: 'Caramel element',
    tag: 'Breton Caramel',
    startX: 230,
    startY: -120,
    startRot: 28,
  },
  {
    src: '/images/flavor-berry.png',
    label: 'flavor-berry.png',
    alt: 'Berry element',
    tag: 'Wild Berry & Crème',
    startX: -210,
    startY: 150,
    startRot: -20,
  },
  {
    src: '/images/hero-slice.png',
    label: 'hero-slice.png',
    alt: 'Ganache slice',
    tag: '72% Cacao Slice',
    startX: 220,
    startY: 145,
    startRot: 24,
  },
];

export const IngredientMorphCanvas: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const centerCakeRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  useGSAP(
    () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: '+=220%',
          pin: true,
          scrub: 0.65,
          onUpdate: (self) => {
            setScrollProgress(Math.round(self.progress * 100));
          },
        },
      });

      // 1. Center cake emerges, rotates in 3D, and scales into prominence
      tl.fromTo(
        centerCakeRef.current,
        { scale: 0.58, rotationY: -35, rotationZ: -10, opacity: 0.45 },
        { scale: 1.12, rotationY: 22, rotationZ: 0, opacity: 1, ease: 'power2.inOut' },
        0
      );

      // 2. Orbiting nodes converge inward from outer corners and tuck behind/around the cake
      ORBIT_NODES.forEach((node, idx) => {
        const el = nodeRefs.current[idx];
        if (!el) return;

        tl.fromTo(
          el,
          {
            x: node.startX,
            y: node.startY,
            rotation: node.startRot,
            scale: 0.85,
            opacity: 0.9,
          },
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 0.25,
            opacity: 0,
            ease: 'power2.inOut',
          },
          0
        );
      });

      // 3. Orbital ring & golden aura expand and spin with scroll
      tl.fromTo(
        ringRef.current,
        { scale: 0.7, rotation: -45, opacity: 0.35 },
        { scale: 1.25, rotation: 135, opacity: 0.9, ease: 'none' },
        0
      ).fromTo(
        glowRef.current,
        { scale: 0.75, opacity: 0.35 },
        { scale: 1.45, opacity: 0.95, ease: 'none' },
        0
      );
    },
    { scope: sectionRef }
  );

  const stageTitle =
    scrollProgress < 35
      ? '01. Converging Signature Notes'
      : scrollProgress < 75
        ? '02. Tempering & Fusion'
        : '03. Sculpted Masterpiece';

  const stageDetail =
    scrollProgress < 35
      ? 'Pistachio, salted caramel, wild berry & dark cacao elements draw inward.'
      : scrollProgress < 75
        ? '72% Belgian couverture and aromatic layers harmonize into velvet ganache.'
        : 'Finished with gold leaf and precision tiers—ready for bespoke presentation.';

  return (
    <section
      id="craft"
      ref={sectionRef}
      style={{ perspective: '1400px' }}
      className="relative min-h-screen w-full flex flex-col items-center justify-center px-6 py-16 bg-[#140B07] border-y border-[#F5E6D3]/10 overflow-hidden"
    >
      {/* Header */}
      <div className="text-center max-w-2xl z-20 mb-4">
        <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.25em] text-[#D4AF37]">
          <Sparkles className="w-3.5 h-3.5" />
          Kinetic Scroll Alchemy
        </span>
        <h2 className="mt-2 font-serif text-3xl sm:text-5xl text-[#F5E6D3]">
          From Elements to <span className="italic text-[#D4AF37]">Velvet Form</span>
        </h2>
      </div>

      {/* Kinetic Convergence Stage */}
      <div className="relative w-full max-w-[680px] h-[420px] sm:h-[500px] flex items-center justify-center">
        {/* Radial Gold Aura */}
        <div
          ref={glowRef}
          className="pointer-events-none absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full blur-[110px] will-change-transform"
          style={{
            background:
              'radial-gradient(circle, rgba(212,175,55,0.34) 0%, rgba(198,139,89,0.16) 55%, transparent 78%)',
          }}
        />

        {/* Rotating Gold Orbital Ring */}
        <div
          ref={ringRef}
          className="pointer-events-none absolute w-80 h-80 sm:w-[450px] sm:h-[450px] rounded-full border border-[#D4AF37]/30 will-change-transform"
        />

        {/* Converging Outer Nodes */}
        {ORBIT_NODES.map((node, idx) => (
          <div
            key={node.tag}
            ref={(el) => {
              nodeRefs.current[idx] = el;
            }}
            className="absolute z-10 w-24 h-24 sm:w-32 sm:h-32 flex flex-col items-center justify-center will-change-transform"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <StudioAsset
              src={node.src}
              alt={node.alt}
              label={node.label}
              className="w-full h-full drop-shadow-[0_18px_24px_rgba(0,0,0,0.9)]"
            />
            <span className="mt-1 px-2.5 py-0.5 rounded-full bg-[#24130C]/90 border border-[#D4AF37]/30 text-[10px] uppercase tracking-wider text-[#F5E6D3]/85 whitespace-nowrap">
              {node.tag}
            </span>
          </div>
        ))}

        {/* Hero Centerpiece Cake */}
        <div
          ref={centerCakeRef}
          className="relative z-20 w-60 h-60 sm:w-80 sm:h-80 flex items-center justify-center will-change-transform"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <StudioAsset
            src="/images/hero-cake.png"
            alt="Masterpiece dark chocolate cake"
            label="hero-cake.png"
            className="w-full h-full drop-shadow-[0_32px_45px_rgba(0,0,0,0.95)]"
          />
        </div>
      </div>

      {/* Scroll Progress & Stage Readout */}
      <div className="mt-4 z-20 w-full max-w-md text-center">
        <p className="text-xs sm:text-sm font-semibold tracking-wider text-[#D4AF37]">
          {stageTitle} — {scrollProgress}%
        </p>
        <p className="mt-1 text-xs text-[#F5E6D3]/70">{stageDetail}</p>
        <div className="mt-3 w-full h-1.5 bg-[#24130C] rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#8C6239] via-[#D4AF37] to-[#F5E6D3] transition-all duration-75"
            style={{ width: `${scrollProgress}%` }}
          />
        </div>
      </div>
    </section>
  );
};