import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowDown, Sparkles } from 'lucide-react';
import { StudioAsset } from './StudioAsset';

gsap.registerPlugin(ScrollTrigger);

export const HeroShowcase: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const cakeWrapperRef = useRef<HTMLDivElement | null>(null);
  const sliceRef = useRef<HTMLDivElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);
  const haloRingRef = useRef<HTMLDivElement | null>(null);
  const headlineRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      // 1. Dramatic initial entrance
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.from('.hero-badge', { y: 24, opacity: 0, duration: 0.65 })
        .from('.hero-title', { y: 50, opacity: 0, duration: 0.9 }, '-=0.35')
        .from('.hero-sub', { y: 30, opacity: 0, duration: 0.75 }, '-=0.45')
        .from(
          auraRef.current,
          { scale: 0.4, opacity: 0, duration: 1.2, ease: 'power2.out' },
          '-=0.8'
        )
        .from(
          cakeWrapperRef.current,
          {
            scale: 0.55,
            rotationY: -38,
            rotationZ: -12,
            y: 70,
            opacity: 0,
            duration: 1.3,
            ease: 'elastic.out(1, 0.65)',
          },
          '-=0.9'
        )
        .from(
          sliceRef.current,
          {
            scale: 0.5,
            x: 120,
            y: 90,
            rotation: -22,
            opacity: 0,
            duration: 1.1,
            ease: 'back.out(1.6)',
          },
          '-=0.95'
        );

      // 2. Continuous breathing levitation + slow orbital ring rotation
      gsap.to(cakeWrapperRef.current, {
        y: -22,
        rotationZ: 2.5,
        duration: 3.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(sliceRef.current, {
        y: -26,
        x: 10,
        rotation: 12,
        duration: 2.7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(auraRef.current, {
        scale: 1.16,
        opacity: 0.95,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(haloRingRef.current, {
        rotation: 360,
        duration: 28,
        repeat: -1,
        ease: 'none',
      });

      // 3. Large bidirectional scroll choreography
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.9,
        },
      });

      scrollTl
        .to(
          cakeWrapperRef.current,
          {
            scale: 1.24,
            rotationY: 36,
            rotationZ: -9,
            xPercent: -8,
            yPercent: 22,
            ease: 'none',
          },
          0
        )
        .to(
          sliceRef.current,
          {
            scale: 1.38,
            xPercent: 52,
            yPercent: -48,
            rotation: 34,
            ease: 'none',
          },
          0
        )
        .to(
          auraRef.current,
          {
            scale: 1.45,
            xPercent: 10,
            ease: 'none',
          },
          0
        )
        .to(
          headlineRef.current,
          {
            yPercent: -28,
            opacity: 0.15,
            ease: 'none',
          },
          0
        );
    },
    { scope: sectionRef }
  );

  // Interactive 3D tilt: cake tilts toward cursor, slice counter-tilts for depth
  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!cakeWrapperRef.current || !sliceRef.current) return;
    const { innerWidth, innerHeight } = window;
    const normX = e.clientX / innerWidth - 0.5;
    const normY = e.clientY / innerHeight - 0.5;

    gsap.to(cakeWrapperRef.current, {
      rotationY: normX * 28,
      rotationX: -normY * 24,
      x: normX * 18,
      y: normY * 14,
      duration: 0.65,
      ease: 'power2.out',
    });

    gsap.to(sliceRef.current, {
      rotationY: -normX * 32,
      rotationX: normY * 26,
      x: normX * 34,
      y: normY * 28,
      duration: 0.75,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = () => {
    if (!cakeWrapperRef.current || !sliceRef.current) return;
    gsap.to([cakeWrapperRef.current, sliceRef.current], {
      rotationX: 0,
      rotationY: 0,
      x: 0,
      duration: 0.9,
      ease: 'power3.out',
    });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative min-h-screen pt-28 pb-20 px-6 md:px-14 lg:px-20 flex flex-col lg:flex-row items-center justify-between gap-10 overflow-hidden"
      style={{ perspective: '1400px' }}
    >
      {/* Left Editorial Copy */}
      <div ref={headlineRef} className="relative z-20 max-w-xl text-center lg:text-left shrink-0">
        <div className="hero-badge inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#D4AF37]/30 bg-[#24130C]/80 text-xs uppercase tracking-[0.2em] text-[#D4AF37] mb-6">
          <Sparkles className="w-3.5 h-3.5" />
          Haute Pâtisserie &amp; Bespoke Cakes
        </div>

        <h1 className="hero-title font-serif text-5xl sm:text-6xl xl:text-7xl leading-[1.04] tracking-tight text-[#F5E6D3]">
          Sculpted in <span className="italic text-[#D4AF37]">Velvet</span> &amp; Dark Cacao.
        </h1>

        <p className="hero-sub mt-6 text-base sm:text-lg text-[#F5E6D3]/75 leading-relaxed">
          Every tier is tempered, layered, and finished by hand using 72% single-origin Belgian couverture,
          Madagascar bourbon vanilla, and 24-karat edible gold leaf.
        </p>

        <div className="hero-sub mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-4">
          <a
            href="#craft"
            className="px-7 py-3.5 rounded-full bg-[#D4AF37] text-[#140B07] text-xs font-bold uppercase tracking-widest hover:bg-[#f0ca4d] transition-all shadow-lg shadow-[#D4AF37]/25"
          >
            Explore The Craft
          </a>
          <a
            href="#flavors"
            className="px-7 py-3.5 rounded-full border border-[#F5E6D3]/25 text-xs font-semibold uppercase tracking-widest hover:border-[#D4AF37] hover:text-[#D4AF37] transition-all"
          >
            View Signatures
          </a>
        </div>
      </div>

      {/* Right Large 3D Floating Cake Stage */}
      <div
        ref={stageRef}
        className="relative z-10 w-full lg:flex-1 max-w-2xl h-[480px] sm:h-[580px] xl:h-[660px] flex items-center justify-center"
      >
        {/* Warm Radial Spotlight Aura */}
        <div
          ref={auraRef}
          className="pointer-events-none absolute w-[360px] h-[360px] sm:w-[500px] sm:h-[500px] rounded-full blur-[110px]"
          style={{
            background:
              'radial-gradient(circle, rgba(212,175,55,0.28) 0%, rgba(140,98,57,0.14) 48%, transparent 75%)',
          }}
        />

        {/* Subtle Rotating Gold Orbital Ring */}
        <div
          ref={haloRingRef}
          className="pointer-events-none absolute w-[340px] h-[340px] sm:w-[470px] sm:h-[470px] xl:w-[540px] xl:h-[540px] rounded-full border border-dashed border-[#D4AF37]/20"
        />

        {/* Main Large Hero Cake */}
        <div
          ref={cakeWrapperRef}
          className="relative z-10 w-80 h-80 sm:w-[440px] sm:h-[440px] xl:w-[510px] xl:h-[510px] flex items-center justify-center will-change-transform"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <StudioAsset
            src="/images/hero-cake.png"
            alt="Belgian Dark Chocolate Gold Leaf Cake"
            label="hero-cake.png"
            className="w-full h-full scale-[1.08] drop-shadow-[0_40px_55px_rgba(0,0,0,0.92)]"
          />
        </div>

        {/* Large Floating Satellite Slice */}
        <div
          ref={sliceRef}
          className="relative sm:absolute z-20 -ml-16 sm:ml-0 sm:-bottom-4 sm:right-2 xl:right-6 w-44 h-44 sm:w-56 sm:h-56 xl:w-64 xl:h-64 will-change-transform"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <StudioAsset
            src="/images/hero-slice.png"
            alt="Chocolate Truffle Cake Slice"
            label="hero-slice.png"
            className="w-full h-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.95)]"
          />
        </div>
      </div>

      {/* Scroll Cue */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#F5E6D3]/50">
        <span className="text-[10px] uppercase tracking-[0.25em]">Scroll to Morph</span>
        <ArrowDown className="w-4 h-4 text-[#D4AF37] animate-bounce" />
      </div>
    </section>
  );
};