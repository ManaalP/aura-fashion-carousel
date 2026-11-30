import React, { useState, useEffect } from 'react';
import { Search, X, ArrowRight } from 'lucide-react';
import { Product } from '../data/products';

interface SearchOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const SearchOverlay: React.FC<SearchOverlayProps> = ({
  isOpen,
  onClose,
  products,
  onSelectProduct,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filtered = query.trim()
    ? products.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.description.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/65 backdrop-blur-md flex flex-col justify-start pt-16 sm:pt-24 px-4 sm:px-6 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl mx-auto bg-[#faf8f5] rounded-3xl p-6 sm:p-8 shadow-2xl border border-stone-200 animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top search input */}
        <div className="flex items-center space-x-4 border-b border-stone-300 pb-4">
          <Search size={24} className="text-stone-400" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search silhouettes, fabrics, linen, cashmere..."
            className="w-full font-serif text-xl sm:text-2xl bg-transparent outline-none text-stone-900 placeholder:text-stone-400 placeholder:font-sans"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="p-1 hover:bg-stone-200 rounded-full text-stone-500"
            >
              <X size={18} />
            </button>
          )}
          <button
            onClick={onClose}
            className="p-2 hover:bg-stone-200 rounded-full text-stone-700"
            aria-label="Close search"
          >
            <X size={22} />
          </button>
        </div>

        {/* Results */}
        <div className="mt-6 max-h-[60vh] overflow-y-auto">
          {query.trim() === '' ? (
            <div className="py-8 text-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-stone-400 mb-3">
                Suggested Searches
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {['Linen Dress', 'Virgin Wool', 'Streetwear', 'Silk Kurta', 'Cashmere', 'Parka'].map(
                  (term) => (
                    <button
                      key={term}
                      onClick={() => setQuery(term)}
                      className="px-4 py-2 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-medium uppercase tracking-wider transition-colors cursor-pointer"
                    >
                      {term}
                    </button>
                  )
                )}
              </div>
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-12 text-center text-stone-500">
              <p className="font-serif text-xl mb-1">No items found matching "{query}"</p>
              <p className="text-xs text-stone-400">Try searching by category or fabric material.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {filtered.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    onSelectProduct(item);
                    onClose();
                  }}
                  className="flex items-center space-x-3 p-3 rounded-2xl border border-stone-200 bg-white hover:border-[#c8553d] hover:shadow-md transition-all cursor-pointer group"
                >
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-14 h-18 object-cover rounded-xl"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] uppercase font-bold text-[#c8553d] tracking-wider">
                      {item.category}
                    </span>
                    <h5 className="font-serif text-base text-stone-900 group-hover:text-[#c8553d] transition-colors truncate">
                      {item.name}
                    </h5>
                    <span className="text-xs font-semibold text-stone-800">${item.price}</span>
                  </div>
                  <ArrowRight
                    size={16}
                    className="text-stone-400 group-hover:text-[#c8553d] group-hover:translate-x-1 transition-all"
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
