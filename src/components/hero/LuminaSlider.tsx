import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

interface LuminaSlide {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  tagline: string;
  price: string;
}

const slides: LuminaSlide[] = [
  {
    id: 'lum-1',
    title: 'Lumina Slider',
    subtitle: 'A bold carbon frame that illuminates the wind.',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1800&auto=format&fit=crop',
    tagline: 'AERODYNAMIC OPTICS // 01',
    price: '$280.00',
  },
  {
    id: 'lum-2',
    title: 'Solaris Blade',
    subtitle: 'Gradient amber lenses encased in lightweight forged magnesium.',
    image: 'https://images.unsplash.com/photo-1577803645773-f96470509666?q=80&w=1800&auto=format&fit=crop',
    tagline: 'SUNBURST REFRACTION // 02',
    price: '$310.00',
  },
  {
    id: 'lum-3',
    title: 'Nocturne Visor',
    subtitle: 'Polarized wraparound shields built for nocturnal velocity.',
    image: 'https://images.unsplash.com/photo-1508296695146-257a814070b4?q=80&w=1800&auto=format&fit=crop',
    tagline: 'OBSIDIAN POLAR // 03',
    price: '$260.00',
  },
];

export const LuminaSlider: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // 6s Autoplay loop
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused]);

  const activeSlide = slides[currentIdx];

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % slides.length);
  };

  return (
    <section
      className="relative w-full h-screen min-h-[700px] bg-[#070707] text-white flex flex-col justify-between overflow-hidden select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background Image with Motion-Blur Wipe */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeSlide.id}
          initial={{ opacity: 0, filter: 'blur(18px)', scale: 1.05 }}
          animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
          exit={{ opacity: 0, filter: 'blur(18px)', scale: 1.03 }}
          transition={{ duration: 0.75, ease: [0.65, 0, 0.35, 1] }}
          className="absolute inset-0 z-0"
        >
          <img
            src={activeSlide.image}
            alt={activeSlide.title}
            className="w-full h-full object-cover object-center filter brightness-[0.65] contrast-[1.12]"
          />

          {/* Moody Studio Vignette Gradients */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/60 pointer-events-none" />
        </motion.div>
      </AnimatePresence>

      {/* Futuristic Glowing Orange Light-Streak Passing Across the Screen */}
      <motion.div
        key={`streak-${currentIdx}`}
        initial={{ x: '-100%', opacity: 0 }}
        animate={{ x: '100%', opacity: [0, 0.85, 0] }}
        transition={{ duration: 1.1, ease: 'easeInOut' }}
        className="absolute top-[48%] left-0 w-full h-[6px] bg-gradient-to-r from-transparent via-[#ff5500] to-transparent blur-sm pointer-events-none z-10"
      />
      <motion.div
        key={`streak-glow-${currentIdx}`}
        initial={{ x: '-100%', opacity: 0 }}
        animate={{ x: '100%', opacity: [0, 0.5, 0] }}
        transition={{ duration: 1.3, ease: 'easeInOut' }}
        className="absolute top-[45%] left-0 w-full h-24 bg-gradient-to-r from-transparent via-[#ff5500]/30 to-transparent blur-2xl pointer-events-none z-10"
      />

      {/* Top Header Placeholder spacing */}
      <div className="pt-20 px-8 sm:px-14 z-20 flex justify-between items-center">
        <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-[#ff5500] font-semibold flex items-center gap-1.5">
          <Sparkles size={13} />
          {activeSlide.tagline}
        </span>
      </div>

      {/* Bottom Content Area */}
      <div className="px-8 sm:px-14 pb-16 z-20 max-w-7xl w-full mx-auto flex flex-col sm:flex-row items-end justify-between gap-8">
        <div className="max-w-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
            >
              <h2 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-white mb-3">
                {activeSlide.title}
              </h2>
              <p className="font-sans text-sm sm:text-base text-stone-300 font-light leading-relaxed mb-6 max-w-md">
                {activeSlide.subtitle}
              </p>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center space-x-6">
            <button
              onClick={() => alert(`Purchasing ${activeSlide.title}`)}
              className="group inline-flex items-center gap-2 text-xs sm:text-sm uppercase tracking-widest font-bold text-white border-b-2 border-white pb-1 hover:text-[#ff5500] hover:border-[#ff5500] transition-colors cursor-pointer"
            >
              <span>Shop Now ({activeSlide.price})</span>
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Carousel slide counter and arrows */}
        <div className="flex items-center space-x-4 self-end sm:self-auto">
          <div className="flex items-center space-x-2 mr-2">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentIdx(idx)}
                className={`h-1.5 rounded-full transition-all cursor-pointer ${
                  currentIdx === idx ? 'w-8 bg-[#ff5500]' : 'w-2 bg-white/40 hover:bg-white/70'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={handlePrev}
            className="w-10 h-10 rounded-full border border-white/20 bg-black/40 hover:bg-white/20 flex items-center justify-center text-white transition-all cursor-pointer"
            aria-label="Previous slide"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={handleNext}
            className="w-10 h-10 rounded-full border border-white/20 bg-black/40 hover:bg-white/20 flex items-center justify-center text-white transition-all cursor-pointer"
            aria-label="Next slide"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
};
