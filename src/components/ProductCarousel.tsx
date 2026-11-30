import React, { useMemo } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import { Product, ProductCategory } from '../data/products';
import { ProductCard } from './ProductCard';
import { useCarouselControls } from '../hooks/useCarouselControls';

interface ProductCarouselProps {
  products: Product[];
  activeCategory: ProductCategory;
  onQuickView: (product: Product) => void;
  title?: string;
  subtitle?: string;
}

export const ProductCarousel: React.FC<ProductCarouselProps> = ({
  products,
  activeCategory,
  onQuickView,
  title = "New Arrivals",
  subtitle = "Exquisite craftsmanship tailored for contemporary living"
}) => {
  // Filter products according to category
  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return products;
    return products.filter((p) => p.category === activeCategory);
  }, [products, activeCategory]);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: 'start',
    containScroll: 'trimSnaps',
    dragFree: true,
  });

  const { prevBtnDisabled, nextBtnDisabled, scrollPrev, scrollNext } = useCarouselControls(emblaApi);

  return (
    <section id="new-arrivals" className="w-full py-16 sm:py-20 bg-[#faf8f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header row with Title and Arrow Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 text-[#c8553d] text-xs uppercase tracking-widest font-semibold mb-2">
              <Sparkles size={14} />
              <span>Seasonal Highlights</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-stone-900 tracking-tight">
              {title}
            </h2>
            <p className="font-sans text-sm sm:text-base text-stone-500 mt-2 font-light max-w-xl">
              {subtitle}
            </p>
          </div>

          {/* Desktop Navigation Arrows (edge disabled) */}
          <div className="flex items-center space-x-3 self-end sm:self-auto">
            <button
              onClick={scrollPrev}
              disabled={prevBtnDisabled}
              className={`w-11 h-11 rounded-full border border-stone-300 flex items-center justify-center transition-all cursor-pointer ${
                prevBtnDisabled
                  ? 'opacity-30 cursor-not-allowed text-stone-400 bg-transparent'
                  : 'text-stone-800 hover:bg-stone-900 hover:text-white hover:border-stone-900 active:scale-95'
              }`}
              aria-label="Previous Products"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={scrollNext}
              disabled={nextBtnDisabled}
              className={`w-11 h-11 rounded-full border border-stone-300 flex items-center justify-center transition-all cursor-pointer ${
                nextBtnDisabled
                  ? 'opacity-30 cursor-not-allowed text-stone-400 bg-transparent'
                  : 'text-stone-800 hover:bg-stone-900 hover:text-white hover:border-stone-900 active:scale-95'
              }`}
              aria-label="Next Products"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Carousel Viewport: 1 card + peek on mobile (flex-[0_0_82%]), 2 on tablet (flex-[0_0_46%]), 4 on desktop (flex-[0_0_24%]) */}
        <div className="embla overflow-visible" ref={emblaRef}>
          <div className="embla__container -ml-4 sm:-ml-6 flex">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="embla__slide pl-4 sm:pl-6 flex-[0_0_82%] sm:flex-[0_0_46%] lg:flex-[0_0_24%] min-w-0"
              >
                <ProductCard product={product} onQuickView={onQuickView} />
              </div>
            ))}
          </div>
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-stone-500 font-serif text-xl">No garments found in this category.</p>
          </div>
        )}
      </div>
    </section>
  );
};
