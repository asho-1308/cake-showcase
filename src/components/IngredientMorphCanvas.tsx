import React, { useState } from 'react';
import { ArrowRight, ChefHat } from 'lucide-react';

const SmartAsset: React.FC<{
  primarySrc: string;
  fallbackSrc: string;
  alt: string;
  className?: string;
}> = ({ primarySrc, fallbackSrc, alt, className = '' }) => {
  const [src, setSrc] = useState(primarySrc);

  return (
    <img
      src={src}
      alt={alt}
      onError={() => {
        if (src !== fallbackSrc) setSrc(fallbackSrc);
      }}
      className={`object-contain select-none pointer-events-none ${className}`}
    />
  );
};

export const IngredientMorphCanvas: React.FC = () => {
  return (
    <section
      id="craft"
      className="relative w-full px-6 md:px-14 lg:px-20 py-24 bg-[#140B07] border-y border-[#F5E6D3]/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Top Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#D4AF37]">
            <ChefHat className="w-4 h-4" />
            Ingredient-to-Cake Production
          </span>
          <h2 className="mt-2 font-serif text-3xl sm:text-5xl text-[#F5E6D3]">
            Raw Elements on the Left, <span className="italic text-[#D4AF37]">Final Cake</span> on the Right
          </h2>
        </div>

        {/* Static Left-to-Right Production Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          {/* Left Column: Raw Ingredients */}
          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col items-center justify-center gap-6">
            <div className="flex flex-col items-center">
              <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-2xl border border-[#D4AF37]/25 bg-[#1E100A]/90 p-3 shadow-xl flex items-center justify-center">
                <SmartAsset
                  primarySrc="/images/craft-cacao-butter.png"
                  fallbackSrc="/images/flavor-caramel.png"
                  alt="72% cacao and cultured butter"
                  className="w-full h-full"
                />
              </div>
              <span className="mt-2.5 text-xs uppercase tracking-widest text-[#F5E6D3]/80">
                72% Cacao &amp; Butter
              </span>
            </div>

            <div className="flex flex-col items-center">
              <div className="w-32 h-32 sm:w-36 sm:h-36 rounded-2xl border border-[#D4AF37]/25 bg-[#1E100A]/90 p-3 shadow-xl flex items-center justify-center">
                <SmartAsset
                  primarySrc="/images/craft-berries-vanilla.png"
                  fallbackSrc="/images/flavor-berry.png"
                  alt="Ripe berries and vanilla bean"
                  className="w-full h-full"
                />
              </div>
              <span className="mt-2.5 text-xs uppercase tracking-widest text-[#F5E6D3]/80">
                Berries &amp; Vanilla
              </span>
            </div>
          </div>

          {/* Center Flow Indicator */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center py-4">
            <div className="w-full max-w-xs flex items-center justify-center gap-3">
              <div className="h-[2px] flex-1 bg-gradient-to-r from-[#8C6239]/30 via-[#D4AF37] to-[#D4AF37]" />
              <div className="px-4 py-2 rounded-full border border-[#D4AF37]/40 bg-[#24130C] text-[#D4AF37] flex items-center gap-1.5 text-xs uppercase tracking-widest shadow-lg">
                <span>Crafted Into</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
              <div className="h-[2px] flex-1 bg-gradient-to-r from-[#D4AF37] via-[#F5E6D3]/70 to-[#D4AF37]/30" />
            </div>
            <p className="mt-3 text-center text-xs sm:text-sm text-[#F5E6D3]/70 max-w-xs leading-relaxed">
              Small-batch couverture, cultured butter, and botanical infusions tempered by hand into
              every finished tier.
            </p>
          </div>

          {/* Right Column: Final Constructed Cake */}
          <div className="lg:col-span-4 relative flex flex-col items-center justify-center min-h-[320px] sm:min-h-[380px]">
            <div
              className="pointer-events-none absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full blur-[105px]"
              style={{
                background:
                  'radial-gradient(circle, rgba(212,175,55,0.28) 0%, rgba(198,139,89,0.14) 55%, transparent 78%)',
              }}
            />

            <div className="relative z-10 w-60 h-60 sm:w-72 sm:h-72 lg:w-80 lg:h-80 flex items-center justify-center">
              <SmartAsset
                primarySrc="/images/craft-final-cake.png"
                fallbackSrc="/images/hero-cake.png"
                alt="Finished artisan chocolate cake"
                className="w-full h-full drop-shadow-[0_32px_45px_rgba(0,0,0,0.95)]"
              />
            </div>

            <span className="relative z-10 mt-3 px-4 py-1 rounded-full border border-[#D4AF37]/30 bg-[#24130C]/90 text-xs uppercase tracking-widest text-[#D4AF37]">
              Finished Signature Cake
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};