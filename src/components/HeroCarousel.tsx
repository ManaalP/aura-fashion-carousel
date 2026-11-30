import React, { useEffect, useState, useRef } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import { heroSlides, ProductCategory } from '../data/products';

interface HeroCarouselProps {
  onExploreCategory: (category: ProductCategory) => void;
}

export const HeroCarousel: React.FC<HeroCarouselProps> = ({ onExploreCategory }) => {
  const [autoplayProgress, setAutoplayProgress] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Check reduced motion preference
  const prefersReducedMotion = typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

  const autoplay = useRef(
    Autoplay({
      delay: 5000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
      active: !prefersReducedMotion,
    })
  );

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      skipSnaps: false,
      duration: 30,
    },
    prefersReducedMotion ? [] : [autoplay.current]
  );

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
      setAutoplayProgress(0);
    };

    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);

    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi]);

  // Animated progress bar for active dot
  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;

    setAutoplayProgress(0);
    const interval = 50;
    const step = (interval / 5000) * 100;

    const timer = setInterval(() => {
      setAutoplayProgress((prev) => {
        if (prev >= 100) return 0;
        return prev + step;
      });
    }, interval);

    return () => clearInterval(timer);
  }, [selectedIndex, prefersReducedMotion, isPaused]);

  const handleCtaClick = (cat: ProductCategory) => {
    onExploreCategory(cat);
    const target = document.getElementById('new-arrivals');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      className="relative w-full h-screen min-h-[640px] max-h-[1050px] overflow-hidden bg-stone-950 text-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
      aria-label="Featured Collections Carousel"
    >
      {/* Embla Viewport */}
      <div className="embla h-full w-full" ref={emblaRef}>
        <div className="embla__container h-full w-full">
          {heroSlides.map((slide, index) => (
            <div
              key={slide.id}
              className="embla__slide relative flex-[0_0_100%] h-full w-full overflow-hidden"
            >
              {/* Background Model Photo */}
              <img
                src={slide.image}
                alt={slide.title}
                fetchPriority={index === 0 ? "high" : "auto"}
                loading={index === 0 ? "eager" : "lazy"}
                className="absolute inset-0 w-full h-full object-cover object-top filter brightness-[0.82] contrast-[1.04] transition-transform duration-1000 scale-[1.03]"
              />

              {/* Editorial Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/30 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/30 pointer-events-none" />

              {/* Text & Content Overlay */}
              <div className="relative h-full max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col justify-end pb-24 sm:pb-28 lg:pb-32 z-10">
                <div className="max-w-2xl transform transition-all duration-700">
                  <span className="inline-block text-xs sm:text-sm font-sans uppercase tracking-[0.35em] text-white/90 mb-3 bg-white/10 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/20">
                    {slide.eyebrow}
                  </span>

                  <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal leading-[1.08] tracking-tight mb-4 drop-shadow-md">
                    {slide.title}
                  </h1>

                  <p className="font-sans text-sm sm:text-base lg:text-lg text-white/85 font-light leading-relaxed mb-8 max-w-lg">
                    {slide.subtitle}
                  </p>

                  <div className="flex flex-wrap items-center gap-4">
                    <button
                      onClick={() => handleCtaClick(slide.category)}
                      className="group inline-flex items-center gap-2.5 bg-[#faf8f5] text-[#1c1c1c] hover:bg-[#c8553d] hover:text-white px-7 py-3.5 rounded-full text-xs sm:text-sm font-semibold uppercase tracking-widest transition-all duration-300 shadow-xl cursor-pointer"
                    >
                      <span>{slide.cta}</span>
                      <ArrowUpRight size={17} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>

                    <span className="hidden sm:inline-block text-[11px] text-white/60 uppercase tracking-widest">
                      Photo: {slide.photographer} / Unsplash
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Carousel Navigation Arrows */}
      <div className="absolute bottom-8 right-6 sm:right-12 z-20 flex items-center space-x-3">
        <button
          onClick={() => emblaApi && emblaApi.scrollPrev()}
          className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-md hover:bg-white/30 border border-white/20 flex items-center justify-center text-white transition-all cursor-pointer hover:scale-105 active:scale-95"
          aria-label="Previous Hero Slide"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={() => emblaApi && emblaApi.scrollNext()}
          className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-md hover:bg-white/30 border border-white/20 flex items-center justify-center text-white transition-all cursor-pointer hover:scale-105 active:scale-95"
          aria-label="Next Hero Slide"
        >
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Carousel Dots with Progress Bar */}
      <div className="absolute bottom-10 left-6 sm:left-12 z-20 flex items-center space-x-3">
        {heroSlides.map((slide, idx) => {
          const isActive = idx === selectedIndex;
          return (
            <button
              key={slide.id}
              onClick={() => emblaApi && emblaApi.scrollTo(idx)}
              className="relative py-2 focus:outline-none cursor-pointer group"
              aria-label={`Go to slide ${idx + 1}`}
            >
              <div className="w-10 sm:w-14 h-1.5 bg-white/30 rounded-full overflow-hidden transition-all group-hover:bg-white/50">
                {isActive && (
                  <div
                    className="h-full bg-white rounded-full transition-all duration-75"
                    style={{ width: `${autoplayProgress}%` }}
                  />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
};
