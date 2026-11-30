import React, { useEffect } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Truck } from 'lucide-react';
import { useCartStore } from '../store/cartStore';

export const CartDrawer: React.FC = () => {
  const { items, isOpen, closeCart, removeItem, updateQuantity, subtotal } = useCartStore();

  const total = subtotal();
  const freeShippingThreshold = 150;
  const progressToFreeShipping = Math.min(100, (total / freeShippingThreshold) * 100);
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - total);

  // Close on Escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden bg-black/50 backdrop-blur-xs transition-opacity animate-fadeIn"
      onClick={closeCart}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div
          className="w-screen max-w-md bg-[#faf8f5] text-stone-900 shadow-2xl flex flex-col justify-between border-l border-stone-200 animate-slideLeft"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-6 border-b border-stone-200">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <ShoppingBag size={20} className="text-[#c8553d]" />
                <h2 id="cart-drawer-title" className="font-serif text-2xl font-normal">
                  Shopping Bag ({items.reduce((s, i) => s + i.quantity, 0)})
                </h2>
              </div>
              <button
                onClick={closeCart}
                className="p-2 rounded-full hover:bg-stone-200 text-stone-600 transition-colors cursor-pointer"
                aria-label="Close cart"
              >
                <X size={20} />
              </button>
            </div>

            {/* Free Shipping Progress Indicator */}
            <div className="bg-stone-100 p-3.5 rounded-2xl border border-stone-200">
              <div className="flex items-center justify-between text-xs font-medium mb-1.5 text-stone-700">
                <div className="flex items-center gap-1.5">
                  <Truck size={15} className="text-[#c8553d]" />
                  <span>
                    {remainingForFreeShipping === 0
                      ? 'Congratulations! You qualify for Free Worldwide Shipping.'
                      : `Add $${remainingForFreeShipping.toFixed(0)} more for Free Shipping`}
                  </span>
                </div>
                <span>{progressToFreeShipping.toFixed(0)}%</span>
              </div>
              <div className="w-full bg-stone-200 h-2 rounded-full overflow-hidden">
                <div
                  className="bg-[#c8553d] h-full rounded-full transition-all duration-500"
                  style={{ width: `${progressToFreeShipping}%` }}
                />
              </div>
            </div>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="text-center py-20">
                <ShoppingBag size={48} className="mx-auto text-stone-300 mb-4" />
                <p className="font-serif text-xl text-stone-600 mb-2">Your bag is currently empty.</p>
                <p className="text-xs text-stone-400 mb-6 font-light">
                  Explore our seasonal runway collections to select bespoke pieces.
                </p>
                <button
                  onClick={closeCart}
                  className="px-6 py-3 rounded-full bg-[#1c1c1c] text-white text-xs font-semibold uppercase tracking-widest hover:bg-[#c8553d] transition-colors cursor-pointer"
                >
                  Discover Collections
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="flex space-x-4 p-3 bg-white rounded-2xl border border-stone-200 shadow-2xs"
                >
                  {/* Item Image */}
                  <div className="w-20 h-24 rounded-xl overflow-hidden bg-stone-100 flex-shrink-0">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  {/* Item Details */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between">
                        <h4 className="font-serif text-base font-medium text-stone-900 truncate">
                          {item.product.name}
                        </h4>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-stone-400 hover:text-red-500 transition-colors p-1"
                          aria-label="Remove item"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>

                      <div className="text-xs text-stone-500 mt-1 space-x-2">
                        <span>Color: <strong>{item.color}</strong></span>
                        <span>•</span>
                        <span>Size: <strong>{item.size}</strong></span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity Stepper */}
                      <div className="flex items-center border border-stone-200 rounded-lg overflow-hidden bg-stone-50">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-stone-200 text-stone-600 cursor-pointer"
                          aria-label="Decrease quantity"
                        >
                          <Minus size={13} />
                        </button>
                        <span className="w-8 text-center text-xs font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-stone-200 text-stone-600 cursor-pointer"
                          aria-label="Increase quantity"
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <span className="text-sm font-semibold text-stone-900">
                        ${item.product.price * item.quantity}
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
              <div className="space-y-2 mb-4 text-sm">
                <div className="flex justify-between text-stone-500">
                  <span>Subtotal</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-stone-500">
                  <span>Shipping</span>
                  <span>{remainingForFreeShipping === 0 ? 'Complimentary' : '$15.00'}</span>
                </div>
                <div className="flex justify-between text-base font-semibold text-stone-900 pt-2 border-t border-stone-100">
                  <span>Total</span>
                  <span>
                    ${(total + (remainingForFreeShipping === 0 ? 0 : 15)).toFixed(2)}
                  </span>
                </div>
              </div>

              <button
                onClick={() => alert('Demo Store: Secure checkout flow initiated!')}
                className="w-full py-4 rounded-2xl bg-[#1c1c1c] hover:bg-[#c8553d] text-white font-semibold uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg"
              >
                <span>Proceed To Checkout</span>
                <ArrowRight size={16} />
              </button>

              <p className="text-[11px] text-stone-400 text-center mt-3 font-light">
                Taxes and import duties calculated during checkout.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
