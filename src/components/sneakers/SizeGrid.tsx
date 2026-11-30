import React from 'react';

interface SizeGridProps {
  sizes: { label: string; inStock: boolean }[];
  selectedSize: string | null;
  onSelectSize: (size: string) => void;
  compact?: boolean;
}

export const SizeGrid: React.FC<SizeGridProps> = ({
  sizes,
  selectedSize,
  onSelectSize,
  compact = false,
}) => {
  return (
    <div className="flex flex-col">
      <span className="text-[10px] uppercase font-bold tracking-wider text-stone-500 mb-2">
        Select Size (EU)
      </span>
      <div className={`grid ${compact ? 'grid-cols-4 sm:grid-cols-7' : 'grid-cols-4'} gap-1.5`}>
        {sizes.map((s) => {
          const isSelected = selectedSize === s.label;
          return (
            <button
              key={s.label}
              disabled={!s.inStock}
              onClick={() => onSelectSize(s.label)}
              className={`py-2 px-2.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
                !s.inStock
                  ? 'bg-stone-200/50 text-stone-400 border border-stone-200 cursor-not-allowed line-through'
                  : isSelected
                  ? 'bg-[#0a0a0a] text-white shadow-sm ring-2 ring-black/20'
                  : 'bg-white border border-stone-300 text-stone-800 hover:border-black'
              }`}
            >
              {s.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
