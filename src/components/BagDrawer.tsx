import React, { useEffect } from 'react';
import { X, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useBagStore } from '../store/bagStore';

export const BagDrawer: React.FC = () => {
  const { items, isOpen, closeBag, removeItem, subtotal } = useBagStore();

  const total = subtotal();

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBag();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, closeBag]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden bg-black/60 backdrop-blur-xs transition-opacity animate-fadeIn"
      onClick={closeBag}
      role="dialog"
      aria-modal="true"
      aria-labelledby="bag-drawer-title"
    >
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div
          className="w-screen max-w-md bg-[#faf8f5] text-stone-900 shadow-2xl flex flex-col justify-between border-l border-stone-200"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-6 border-b border-stone-200 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <ShoppingBag size={20} className="text-[#c8553d]" />
              <h2 id="bag-drawer-title" className="font-sans font-bold text-xl uppercase tracking-tight">
                Shopping Bag ({items.reduce((s, i) => s + i.quantity, 0)})
              </h2>
            </div>
            <button
              onClick={closeBag}
              className="p-2 rounded-full hover:bg-stone-200 text-stone-600 transition-colors cursor-pointer"
              aria-label="Close bag"
            >
              <X size={20} />
            </button>
          </div>

          {/* Line Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-20">
                <ShoppingBag size={48} className="mx-auto text-stone-300 mb-4" />
                <p className="font-sans font-semibold text-lg text-stone-700 mb-1">
                  Your bag is empty
                </p>
                <p className="text-xs text-stone-400 font-light mb-6">
                  Select a look or explore the sneaker showcase to add items.
                </p>
                <button
                  onClick={closeBag}
                  className="px-6 py-3 rounded-full bg-[#0a0a0a] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#c8553d] transition-colors cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="flex space-x-4 p-3 bg-white rounded-2xl border border-stone-200 shadow-2xs"
                >
                  <div className="w-16 h-20 rounded-xl overflow-hidden bg-stone-100 flex-shrink-0">
                    <img
                      src={item.thumb}
                      alt={item.name}
                      className="w-full h-full object-cover object-center"
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between">
                        <h4 className="font-sans text-xs font-bold text-stone-900 truncate">
                          {item.name}
                        </h4>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-stone-400 hover:text-red-500 transition-colors p-1"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                      <p className="text-[11px] font-mono text-stone-500 mt-0.5">
                        Size: {item.size || 'M / 42'} • Qty: {item.quantity}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-2">
                      <span className="font-mono text-sm font-bold text-stone-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer & Checkout */}
          {items.length > 0 && (
            <div className="p-6 border-t border-stone-200 bg-white">
              <div className="flex justify-between items-center text-sm font-bold text-stone-900 mb-4">
                <span>Subtotal</span>
                <span className="font-mono text-lg">${total.toFixed(2)}</span>
              </div>

              <button
                onClick={() => alert('Demo checkout completed!')}
                className="w-full py-4 rounded-2xl bg-[#0a0a0a] hover:bg-[#c8553d] text-white font-semibold uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg"
              >
                <span>Checkout Now</span>
                <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
