import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import SplashCursor from './components/SplashCursor';
import { HeroShowcase } from './components/HeroShowcase';
import { IngredientMorphCanvas } from './components/IngredientMorphCanvas';
import { SignaturesBento } from './components/SignaturesBento';
import { BespokeTiersStack } from './components/BespokeTiersStack';
import { OrderTastingSection } from './components/OrderTastingSection';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function App() {
  const mainRef = useRef<HTMLDivElement | null>(null);
  const [selectedFlavor, setSelectedFlavor] = useState<string>(
    'Belgian Dark Chocolate & Gold Leaf'
  );

  const handleSelectFlavor = (flavorName: string) => {
    setSelectedFlavor(flavorName);
    const orderEl = document.getElementById('order');
    if (orderEl) {
      orderEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      ref={mainRef}
      className="min-h-screen text-[#F5E6D3] selection:bg-[#D4AF37] selection:text-[#140B07]"
    >
      {/* 1. Add SplashCursor right here at the top of the app wrapper */}
      <SplashCursor
        colors={['#d4af37', '#f5e6d3', '#c68b59']}
        rainbow={false}
        intensity={0.85}
        force={0.85}
        zIndex={40}
      />

      {/* 2. Floating Navbar stays above at z-50 */}
      <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 md:px-12 backdrop-blur-md bg-[#140B07]/70 border-b border-[#F5E6D3]/10">
        <a
          href="#hero"
          className="text-xl font-serif tracking-widest uppercase text-[#D4AF37]"
        >
          Maison Ganache
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm tracking-wider uppercase text-[#F5E6D3]/80">
          <a href="#hero" className="hover:text-[#D4AF37] transition-colors">
            Showcase
          </a>
          <a href="#craft" className="hover:text-[#D4AF37] transition-colors">
            The Craft
          </a>
          <a href="#flavors" className="hover:text-[#D4AF37] transition-colors">
            Signatures
          </a>
          <a href="#tiers" className="hover:text-[#D4AF37] transition-colors">
            Bespoke Tiers
          </a>
        </nav>
        <a
          href="#order"
          className="px-5 py-2 text-xs font-semibold uppercase tracking-widest rounded-full bg-[#D4AF37] text-[#140B07] hover:bg-[#f0ca4d] transition-all"
        >
          Book Tasting
        </a>
      </header>

      {/* 3. Main Sections */}
      <main>
        <HeroShowcase />
        <IngredientMorphCanvas />
        <SignaturesBento onSelectFlavor={handleSelectFlavor} />
        <BespokeTiersStack />
        <OrderTastingSection selectedFlavor={selectedFlavor} />
      </main>

      <footer className="border-t border-[#F5E6D3]/10 py-10 px-6 md:px-16 text-center text-xs tracking-widest uppercase text-[#F5E6D3]/50">
        © {new Date().getFullYear()} Maison Ganache Haute Pâtisserie — Crafted with React &amp; GSAP
      </footer>
    </div>
  );
}