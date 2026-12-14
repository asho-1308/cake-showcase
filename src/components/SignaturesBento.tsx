import React, { useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Flame, Sparkles, Star } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface FlavorItem {
  id: string;
  name: string;
  subtitle: string;
  notes: string;
  price: string;
  image: string;
  fallbackImage: string;
  badge: string;
  span: string;
}

const FLAVORS: FlavorItem[] = [
  {
    id: 'pistachio',
    name: 'Iranian Pistachio & Damask Rose',
    subtitle: 'Roasted Bronte & Persian Pistachio Praline',
    notes: 'Cardamom-infused sponge, whipped mascarpone diplomat, crushed emerald pistachios & organic rose petals.',
    price: '$85',
    image: '/images/flavor-pistachio.png',
    fallbackImage: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=600&q=80',
    badge: 'Chef Signature',
    span: 'md:col-span-2',
  },
  {
    id: 'caramel',
    name: 'Salted Breton Caramel Velvet',
    subtitle: 'Burnt Honey & Fleur de Sel Drip',
    notes: 'Brown-butter sponge layered with amber sea-salt caramel ganache and toasted hazelnut feuilletine crunch.',
    price: '$78',
    image: '/images/flavor-caramel.png',
    fallbackImage: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?auto=format&fit=crop&w=600&q=80',
    badge: 'Bestseller',
    span: 'md:col-span-1',
  },
  {
    id: 'berry',
    name: 'Velvet Strawberry & Champagne',
    subtitle: 'Chantilly Crème & Wild Berry Compote',
    notes: 'Light-as-air vanilla chiffon soaked in elderflower reduction with fresh macerated strawberries.',
    price: '$82',
    image: '/images/flavor-berry.png',
    fallbackImage: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=600&q=80',
    badge: 'Seasonal Limited',
    span: 'md:col-span-3',
  },
];

const CakeImage: React.FC<{ src: string; fallbackSrc: string; alt: string }> = ({
  src,
  fallbackSrc,
  alt,
}) => {
  const [imgSrc, setImgSrc] = useState(src);

  return (
    <img
      src={imgSrc}
      alt={alt}
      onError={() => {
        if (imgSrc !== fallbackSrc) setImgSrc(fallbackSrc);
      }}
      className="w-full h-full object-cover rounded-2xl drop-shadow-[0_20px_25px_rgba(0,0,0,0.85)]"
    />
  );
};

export const SignaturesBento: React.FC<{ onSelectFlavor: (flavorName: string) => void }> = ({
  onSelectFlavor,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        '.flavor-card',
        { y: 40, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        }
      );
    },
    { scope: sectionRef }
  );

  return (
    <section id="flavors" ref={sectionRef} className="py-28 px-6 md:px-16 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6">
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">
            Curated Collection
          </span>
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-[#F5E6D3]">
            Signature <span className="italic text-[#D4AF37]">Creations</span>
          </h2>
        </div>
        <p className="max-w-md text-sm text-[#F5E6D3]/70 leading-relaxed">
          Baked to order in small batches. Select any signature creation below to pre-fill your bespoke tasting or celebration inquiry.
        </p>
      </div>

      {/* Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {FLAVORS.map((item) => (
          <div
            key={item.id}
            className={`flavor-card group relative rounded-3xl border border-[#F5E6D3]/10 bg-gradient-to-br from-[#24130C] to-[#160C08] p-8 flex flex-col justify-between overflow-hidden hover:border-[#D4AF37]/50 transition-all duration-500 ${item.span}`}
          >
            {/* Subtle Hover Glow */}
            <div className="pointer-events-none absolute -right-12 -top-12 w-48 h-48 rounded-full bg-[#D4AF37]/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="max-w-md">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#D4AF37]/15 text-[#D4AF37] text-[11px] font-semibold uppercase tracking-widest mb-4">
                  {item.id === 'pistachio' && <Star className="w-3 h-3" />}
                  {item.id === 'caramel' && <Flame className="w-3 h-3" />}
                  {item.id === 'berry' && <Sparkles className="w-3 h-3" />}
                  {item.badge}
                </span>

                <h3 className="font-serif text-2xl sm:text-3xl text-[#F5E6D3] group-hover:text-[#D4AF37] transition-colors">
                  {item.name}
                </h3>
                <p className="text-xs uppercase tracking-wider text-[#D4AF37]/80 mt-1">
                  {item.subtitle}
                </p>
                <p className="mt-4 text-sm text-[#F5E6D3]/70 leading-relaxed">{item.notes}</p>
              </div>

              {/* Cake Asset */}
              <div className="w-36 h-36 sm:w-44 sm:h-44 shrink-0 self-center transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
                <CakeImage src={item.image} fallbackSrc={item.fallbackImage} alt={item.name} />
              </div>
            </div>

            <div className="mt-8 pt-5 border-t border-[#F5E6D3]/10 flex items-center justify-between">
              <div>
                <span className="text-[11px] uppercase tracking-widest text-[#F5E6D3]/50 block">
                  Starting From
                </span>
                <span className="font-serif text-2xl text-[#D4AF37]">{item.price}</span>
              </div>

              <button
                type="button"
                onClick={() => onSelectFlavor(item.name)}
                className="px-5 py-2.5 rounded-full bg-[#F5E6D3]/10 text-[#F5E6D3] text-xs font-semibold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-[#140B07] transition-all cursor-pointer"
              >
                Reserve This Cake
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};