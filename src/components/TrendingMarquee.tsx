import React from 'react';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import { Product } from '../data/products';

interface TrendingMarqueeProps {
  products: Product[];
  onQuickView: (product: Product) => void;
}

export const TrendingMarquee: React.FC<TrendingMarqueeProps> = ({ products, onQuickView }) => {
  // Duplicate array to create a seamless infinite marquee loop
  const marqueeItems = [...products, ...products];

  return (
    <section className="py-12 bg-stone-100 border-y border-stone-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-6 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Sparkles size={16} className="text-[#c8553d]" />
          <h3 className="font-serif text-2xl text-stone-900 font-normal">
            Trending Now — Live Runways
          </h3>
        </div>
        <span className="text-xs text-stone-500 uppercase tracking-widest hidden sm:inline-block">
          Hover to pause ticker
        </span>
      </div>

      {/* Marquee Track */}
      <div className="relative w-full overflow-hidden select-none">
        {/* Soft edge gradients for smooth marquee entry and exit */}
        <div className="absolute top-0 bottom-0 left-0 w-16 bg-gradient-to-r from-stone-100 to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-16 bg-gradient-to-l from-stone-100 to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee flex items-center space-x-6 py-2">
          {marqueeItems.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              onClick={() => onQuickView(item)}
              className="group flex-shrink-0 w-64 bg-[#faf8f5] p-3 rounded-2xl shadow-xs border border-stone-200/80 hover:shadow-lg transition-all duration-300 flex items-center space-x-3 cursor-pointer hover:border-stone-400"
            >
              <div className="w-16 h-20 rounded-xl overflow-hidden bg-stone-200 flex-shrink-0">
                <img
                  src={item.images[0]}
                  alt={item.name}
                  loading="lazy"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              <div className="flex-1 min-w-0">
                <span className="text-[10px] uppercase font-semibold tracking-wider text-[#c8553d]">
                  {item.category}
                </span>
                <h4 className="font-serif text-sm font-medium text-stone-900 truncate group-hover:text-[#c8553d] transition-colors">
                  {item.name}
                </h4>
                <div className="flex items-baseline space-x-2 mt-1">
                  <span className="text-xs font-bold text-stone-900">
                    ${item.price}
                  </span>
                  {item.oldPrice && (
                    <span className="text-[11px] text-stone-400 line-through">
                      ${item.oldPrice}
                    </span>
                  )}
                </div>
              </div>

              <div className="p-1 text-stone-400 group-hover:text-stone-900 transition-colors">
                <ArrowUpRight size={15} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
