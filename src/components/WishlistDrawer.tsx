import React, { useEffect } from 'react';
import { X, Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { useWishlistStore } from '../store/wishlistStore';
import { useCartStore } from '../store/cartStore';
import { Product } from '../data/products';

interface WishlistDrawerProps {
  onQuickView: (product: Product) => void;
}

export const WishlistDrawer: React.FC<WishlistDrawerProps> = ({ onQuickView }) => {
  const { items, isOpen, closeWishlist, removeItem } = useWishlistStore();
  const addItemToCart = useCartStore((s) => s.addItem);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeWishlist();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, closeWishlist]);

  if (!isOpen) return null;

  const handleMoveToCart = (product: Product) => {
    const firstColor = product.colors[0]?.name || 'Standard';
    const firstSize = product.sizes.find((s) => s.inStock)?.label || product.sizes[0]?.label || 'M';
    addItemToCart(product, firstColor, firstSize, 1);
    removeItem(product.id);
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-xs transition-opacity animate-fadeIn"
      onClick={closeWishlist}
      role="dialog"
      aria-modal="true"
      aria-labelledby="wishlist-drawer-title"
    >
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div
          className="w-screen max-w-md bg-[#faf8f5] text-stone-900 shadow-2xl flex flex-col justify-between border-l border-stone-200 animate-slideLeft"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-6 border-b border-stone-200 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Heart size={20} className="text-[#c8553d] fill-current" />
              <h2 id="wishlist-drawer-title" className="font-serif text-2xl font-normal">
                Wishlist ({items.length})
              </h2>
            </div>
            <button
              onClick={closeWishlist}
              className="p-2 rounded-full hover:bg-stone-200 text-stone-600 transition-colors cursor-pointer"
              aria-label="Close wishlist"
            >
              <X size={20} />
            </button>
          </div>

          {/* Wishlist Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-20">
                <Heart size={48} className="mx-auto text-stone-300 mb-4" />
                <p className="font-serif text-xl text-stone-600 mb-2">No garments saved yet.</p>
                <p className="text-xs text-stone-400 mb-6 font-light">
                  Tap the heart on any product card or quick view to curate your bespoke wishlist.
                </p>
                <button
                  onClick={closeWishlist}
                  className="px-6 py-3 rounded-full bg-[#1c1c1c] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#c8553d] transition-colors cursor-pointer"
                >
                  Start Exploring
                </button>
              </div>
            ) : (
              items.map((product) => (
                <div
                  key={product.id}
                  className="flex space-x-4 p-3 bg-white rounded-2xl border border-stone-200 shadow-2xs group"
                >
                  {/* Product Image */}
                  <div
                    className="w-20 h-24 rounded-xl overflow-hidden bg-stone-100 flex-shrink-0 cursor-pointer"
                    onClick={() => {
                      closeWishlist();
                      onQuickView(product);
                    }}
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform"
                    />
                  </div>

                  {/* Product Info & Actions */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between">
                        <h4
                          onClick={() => {
                            closeWishlist();
                            onQuickView(product);
                          }}
                          className="font-serif text-base font-medium text-stone-900 truncate cursor-pointer hover:text-[#c8553d]"
                        >
                          {product.name}
                        </h4>
                        <button
                          onClick={() => removeItem(product.id)}
                          className="text-stone-400 hover:text-red-500 p-1"
                          aria-label="Remove from wishlist"
                        >
                          <X size={16} />
                        </button>
                      </div>

                      <div className="text-sm font-semibold text-stone-900 mt-1">
                        ${product.price}
                      </div>
                    </div>

                    <div className="flex gap-2 mt-2">
                      <button
                        onClick={() => handleMoveToCart(product)}
                        className="flex-1 py-1.5 px-3 rounded-xl bg-stone-900 hover:bg-[#c8553d] text-white text-xs font-medium uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <ShoppingBag size={13} />
                        <span>Move To Bag</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="p-6 border-t border-stone-200 bg-white">
              <button
                onClick={() => {
                  items.forEach((p) => handleMoveToCart(p));
                }}
                className="w-full py-4 rounded-2xl bg-stone-900 hover:bg-[#c8553d] text-white font-semibold uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg"
              >
                <span>Move All Items To Bag</span>
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
