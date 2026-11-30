import React, { useState } from 'react';
import { ArrowRight, Sparkles, ExternalLink } from 'lucide-react';
import { lookbookItems } from '../data/products';

export const LookbookSplit: React.FC = () => {
  const [selectedLookIdx, setSelectedLookIdx] = useState(0);

  return (
    <section className="py-20 bg-stone-900 text-[#faf8f5] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 border-b border-stone-800 pb-8">
          <div>
            <div className="flex items-center gap-2 text-[#c8553d] text-xs uppercase tracking-widest font-semibold mb-2">
              <Sparkles size={14} />
              <span>Editorial Presentation</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-normal tracking-tight">
              Curated Lookbook 2026
            </h2>
          </div>
          <p className="font-sans text-sm text-stone-400 mt-2 sm:mt-0 font-light max-w-sm">
            Interactive styling sessions photographed in Milan and Copenhagen. Select a capsule to experience the aesthetic vision.
          </p>
        </div>

        {/* Split Container: Big Editorial on Left, Vertical Carousel/List on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Big Model Image with Crossfade */}
          <div className="lg:col-span-7 relative">
            <div className="relative aspect-[3/4] sm:aspect-[4/5] lg:aspect-[3/4] w-full rounded-3xl overflow-hidden shadow-2xl bg-stone-950">
              {lookbookItems.map((item, idx) => (
                <div
                  key={item.id}
                  className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
                    selectedLookIdx === idx ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                  }`}
                >
                  <img
                    src={item.mainImage}
                    alt={item.title}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                  {/* Overlaid Look Information */}
                  <div className="absolute bottom-6 left-6 right-6 z-20">
                    <span className="text-xs uppercase tracking-[0.25em] text-[#c8553d] font-semibold mb-1 block">
                      {item.tagline} • {item.season}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl font-normal text-white mb-2">
                      {item.lookName}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-300 italic font-light mb-4 max-w-md">
                      "{item.quote}"
                    </p>
                    <div className="flex items-center justify-between text-[11px] text-stone-400">
                      <span>Photography by {item.photographer}</span>
                      <a
                        href="https://unsplash.com"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 hover:text-white"
                      >
                        <span>Unsplash Editorial</span>
                        <ExternalLink size={12} />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Thumbnail Selector Cards (Vertical carousel feel) */}
          <div className="lg:col-span-5 flex flex-col space-y-4">
            <h4 className="text-xs uppercase tracking-widest text-stone-400 font-semibold mb-1">
              Select Curated Look
            </h4>
            {lookbookItems.map((item, idx) => {
              const isSelected = selectedLookIdx === idx;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedLookIdx(idx)}
                  className={`group flex items-center p-4 rounded-2xl border transition-all duration-300 text-left cursor-pointer ${
                    isSelected
                      ? 'bg-stone-800/90 border-[#c8553d] shadow-lg translate-x-2'
                      : 'bg-stone-900/50 border-stone-800 hover:bg-stone-800/50 hover:border-stone-700'
                  }`}
                >
                  {/* Thumbnail Image */}
                  <div className="w-16 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-stone-950 mr-4">
                    <img
                      src={item.mainImage}
                      alt={item.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>

                  {/* Thumbnail Info */}
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] uppercase tracking-wider text-[#c8553d] font-semibold">
                      {item.season}
                    </span>
                    <h5 className="font-serif text-lg font-normal text-white truncate">
                      {item.title}
                    </h5>
                    <p className="text-xs text-stone-400 line-clamp-1 font-light mt-0.5">
                      {item.lookName}
                    </p>
                  </div>

                  {/* Indicator Icon */}
                  <ArrowRight
                    size={16}
                    className={`ml-2 transition-transform duration-300 ${
                      isSelected
                        ? 'text-[#c8553d] translate-x-1'
                        : 'text-stone-600 group-hover:text-stone-300'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
