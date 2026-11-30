import React, { useMemo } from 'react';
import { Palette, Check } from 'lucide-react';
import { Product } from '../data/products';

interface StyleStripProps {
  products: Product[];
  selectedColor: string | null;
  onSelectColor: (color: string | null) => void;
}

export const StyleStrip: React.FC<StyleStripProps> = ({
  products,
  selectedColor,
  onSelectColor,
}) => {
  // Extract unique swatches
  const uniqueColors = useMemo(() => {
    const map = new Map<string, string>();
    products.forEach((p) => {
      p.colors.forEach((c) => {
        if (!map.has(c.name)) {
          map.set(c.name, c.hex);
        }
      });
    });
    return Array.from(map.entries()).map(([name, hex]) => ({ name, hex }));
  }, [products]);

  return (
    <div className="w-full py-8 bg-[#faf8f5] border-b border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-2">
            <Palette size={16} className="text-[#c8553d]" />
            <span className="font-serif text-lg text-stone-900 font-medium">
              Curate By Tone / Palette:
            </span>
            {selectedColor && (
              <button
                onClick={() => onSelectColor(null)}
                className="text-xs text-[#c8553d] underline ml-2 cursor-pointer"
              >
                Clear filter
              </button>
            )}
          </div>

          {/* Color swatch row */}
          <div className="flex items-center space-x-3 overflow-x-auto pb-2 scrollbar-none">
            <button
              onClick={() => onSelectColor(null)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                selectedColor === null
                  ? 'bg-stone-900 text-white shadow-xs'
                  : 'bg-stone-200/70 text-stone-700 hover:bg-stone-300'
              }`}
            >
              All Tones
            </button>

            {uniqueColors.map((color) => {
              const isSelected = selectedColor === color.name;
              return (
                <button
                  key={color.name}
                  onClick={() => onSelectColor(isSelected ? null : color.name)}
                  className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs transition-all cursor-pointer whitespace-nowrap border ${
                    isSelected
                      ? 'border-[#c8553d] bg-stone-900 text-white shadow-sm ring-2 ring-[#c8553d]/30'
                      : 'border-stone-300 bg-white text-stone-800 hover:border-stone-500'
                  }`}
                >
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-black/10 flex items-center justify-center"
                    style={{ backgroundColor: color.hex }}
                  >
                    {isSelected && <Check size={10} className="text-white drop-shadow-xs" />}
                  </span>
                  <span className="capitalize">{color.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
