import React from 'react';
import { ProductCategory } from '../data/products';

interface CategoryChipsProps {
  activeCategory: ProductCategory;
  onSelectCategory: (category: ProductCategory) => void;
}

const CATEGORIES: { label: string; value: ProductCategory; count?: number }[] = [
  { label: 'All Pieces', value: 'all' },
  { label: 'Women', value: 'women' },
  { label: 'Men', value: 'men' },
  { label: 'Streetwear', value: 'streetwear' },
  { label: 'Ethnic Weaves', value: 'ethnic' },
  { label: 'Summer Edit', value: 'summer' },
  { label: 'Winter Coat', value: 'winter' },
];

export const CategoryChips: React.FC<CategoryChipsProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  return (
    <div className="w-full py-4 border-b border-stone-200/80 bg-[#faf8f5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none no-scrollbar">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.value;
            return (
              <button
                key={cat.value}
                onClick={() => onSelectCategory(cat.value)}
                className={`px-5 py-2.5 rounded-full text-xs uppercase tracking-widest font-medium transition-all duration-300 whitespace-nowrap cursor-pointer select-none ${
                  isActive
                    ? 'bg-[#1c1c1c] text-[#faf8f5] shadow-md scale-105'
                    : 'bg-stone-200/60 text-stone-700 hover:bg-stone-300/60 hover:text-stone-900'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
