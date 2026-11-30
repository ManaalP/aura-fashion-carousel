import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '../data/products';
import { useCarouselControls } from '../hooks/useCarouselControls';

export const TestimonialsCarousel: React.FC = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: 'start',
  });

  const { scrollPrev, scrollNext, selectedIndex, scrollSnaps, scrollTo } =
    useCarouselControls(emblaApi);

  return (
    <section className="py-20 bg-stone-50 border-t border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12">
          <div>
            <span className="text-xs uppercase tracking-widest text-[#c8553d] font-semibold mb-2 block">
              Collector & Critic Accolades
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 font-normal">
              Words From The Salon
            </h2>
          </div>

          <div className="flex items-center space-x-3 mt-4 sm:mt-0">
            <button
              onClick={scrollPrev}
              className="w-10 h-10 rounded-full border border-stone-300 flex items-center justify-center text-stone-800 hover:bg-stone-900 hover:text-white transition-all cursor-pointer"
              aria-label="Previous review"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={scrollNext}
              className="w-10 h-10 rounded-full border border-stone-300 flex items-center justify-center text-stone-800 hover:bg-stone-900 hover:text-white transition-all cursor-pointer"
              aria-label="Next review"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Embla Testimonials Slider */}
        <div className="embla overflow-hidden" ref={emblaRef}>
          <div className="embla__container -ml-6 flex">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="embla__slide pl-6 flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.333%]"
              >
                <div className="bg-[#faf8f5] p-8 rounded-3xl border border-stone-200/80 shadow-xs h-full flex flex-col justify-between hover:shadow-lg transition-shadow">
                  <div>
                    {/* Stars & Quote Icon */}
                    <div className="flex items-center justify-between mb-6">
                      <div className="flex items-center space-x-1 text-amber-500">
                        {Array.from({ length: t.rating }).map((_, i) => (
                          <Star key={i} size={15} className="fill-current" />
                        ))}
                      </div>
                      <Quote size={24} className="text-[#c8553d]/30" />
                    </div>

                    <p className="font-serif text-stone-800 text-lg leading-relaxed italic mb-8">
                      "{t.text}"
                    </p>
                  </div>

                  {/* Author Meta */}
                  <div className="flex items-center space-x-3 pt-4 border-t border-stone-200">
                    <img
                      src={t.avatar}
                      alt={t.author}
                      className="w-11 h-11 rounded-full object-cover object-top ring-2 ring-stone-300"
                    />
                    <div>
                      <h4 className="text-sm font-semibold text-stone-900">
                        {t.author}
                      </h4>
                      <p className="text-xs text-stone-500 font-light">
                        {t.role}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel Pagination Dots */}
        <div className="flex justify-center items-center space-x-2 mt-8">
          {scrollSnaps.map((_, idx) => (
            <button
              key={idx}
              onClick={() => scrollTo(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                selectedIndex === idx ? 'w-8 bg-[#c8553d]' : 'w-2 bg-stone-300 hover:bg-stone-400'
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
