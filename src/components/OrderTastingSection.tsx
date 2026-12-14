import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { Calendar, CheckCircle, Gift, Send } from 'lucide-react';
import { StudioAsset } from './StudioAsset';

gsap.registerPlugin(ScrollTrigger);

interface OrderTastingSectionProps {
  selectedFlavor: string;
}

export const OrderTastingSection: React.FC<OrderTastingSectionProps> = ({ selectedFlavor }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [flavor, setFlavor] = useState('Belgian Dark Chocolate & Gold Leaf');
  const [eventDate, setEventDate] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedFlavor) {
      setFlavor(selectedFlavor);
    }
  }, [selectedFlavor]);

  useGSAP(
    () => {
      gsap.from(boxRef.current, {
        scale: 0.75,
        rotationY: -30,
        opacity: 0,
        duration: 1.2,
        ease: 'elastic.out(1, 0.7)',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
      });
    },
    { scope: sectionRef }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="order" ref={sectionRef} className="py-28 px-6 md:px-16 max-w-7xl mx-auto">
      <div className="rounded-[2.5rem] border border-[#D4AF37]/25 bg-gradient-to-br from-[#24130C] via-[#1A0E09] to-[#120906] p-8 sm:p-14 shadow-2xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Floating Luxury Gift Box */}
          <div className="lg:col-span-5 flex flex-col items-center text-center">
            <div ref={boxRef} className="w-64 h-64 sm:w-72 sm:h-72 mb-6">
              <StudioAsset
                src="/images/cake-box.png"
                alt="Maison Ganache Luxury Gift Box"
                label="cake-box.png"
                className="w-full h-full drop-shadow-[0_30px_35px_rgba(0,0,0,0.9)]"
              />
            </div>
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#D4AF37]">
              <Gift className="w-4 h-4" />
              Signature Gold-Foiled Packaging
            </div>
            <p className="mt-2 text-sm text-[#F5E6D3]/65 max-w-xs">
              Every creation arrives ribbon-sealed in our keepsake espresso &amp; gold atelier box.
            </p>
          </div>

          {/* Right: Interactive Inquiry / Tasting Form */}
          <div className="lg:col-span-7">
            <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37]">
              Atelier Concierge
            </span>
            <h2 className="mt-2 font-serif text-3xl sm:text-5xl text-[#F5E6D3]">
              Reserve a Cake or <span className="italic text-[#D4AF37]">Private Tasting</span>
            </h2>

            {submitted ? (
              <div className="mt-8 rounded-3xl border border-[#D4AF37]/40 bg-[#140B07]/80 p-8 text-center">
                <CheckCircle className="w-12 h-12 text-[#D4AF37] mx-auto mb-4" />
                <h3 className="font-serif text-2xl text-[#F5E6D3]">Inquiry Received</h3>
                <p className="mt-2 text-sm text-[#F5E6D3]/75 max-w-md mx-auto">
                  Thank you, <span className="text-[#D4AF37] font-semibold">{name || 'Guest'}</span>.
                  Our pastry chef will confirm availability for your{' '}
                  <span className="text-[#D4AF37]">{flavor}</span> creation within 24 hours.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-6 px-6 py-2.5 rounded-full border border-[#D4AF37] text-xs uppercase tracking-widest text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#140B07] transition-all cursor-pointer"
                >
                  Send Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#F5E6D3]/60 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Aarav Sharma"
                      className="w-full rounded-xl border border-[#F5E6D3]/15 bg-[#140B07]/90 px-4 py-3 text-sm text-[#F5E6D3] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#F5E6D3]/60 mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="aarav@example.com"
                      className="w-full rounded-xl border border-[#F5E6D3]/15 bg-[#140B07]/90 px-4 py-3 text-sm text-[#F5E6D3] focus:border-[#D4AF37] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#F5E6D3]/60 mb-2">
                      Selected Cake / Tasting Box
                    </label>
                    <select
                      value={flavor}
                      onChange={(e) => setFlavor(e.target.value)}
                      className="w-full rounded-xl border border-[#F5E6D3]/15 bg-[#140B07]/90 px-4 py-3 text-sm text-[#F5E6D3] focus:border-[#D4AF37] focus:outline-none"
                    >
                      <option>Belgian Dark Chocolate &amp; Gold Leaf</option>
                      <option>Iranian Pistachio &amp; Damask Rose</option>
                      <option>Salted Breton Caramel Velvet</option>
                      <option>Velvet Strawberry &amp; Champagne</option>
                      <option>3-Tier Bespoke Celebration Cake</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-[#F5E6D3]/60 mb-2">
                      Event / Pickup Date
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        required
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="w-full rounded-xl border border-[#F5E6D3]/15 bg-[#140B07]/90 px-4 py-3 text-sm text-[#F5E6D3] focus:border-[#D4AF37] focus:outline-none"
                      />
                      <Calendar className="pointer-events-none absolute right-3.5 top-3.5 w-4 h-4 text-[#D4AF37]/60" />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-[#F5E6D3]/60 mb-2">
                    Inscription or Dietary Notes
                  </label>
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Gold calligraphy plaque text, guest count, or custom floral palette..."
                    className="w-full rounded-xl border border-[#F5E6D3]/15 bg-[#140B07]/90 px-4 py-3 text-sm text-[#F5E6D3] focus:border-[#D4AF37] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-full bg-[#D4AF37] text-[#140B07] text-xs font-bold uppercase tracking-widest hover:bg-[#f0ca4d] transition-all shadow-lg shadow-[#D4AF37]/20 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  Confirm Reservation Request
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};