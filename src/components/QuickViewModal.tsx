import React, { useState, useEffect } from 'react';
import { X, Heart, Plus, Minus, Check, ArrowRight, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { Product } from '../data/products';
import { useCartStore } from '../store/cartStore';
import { useWishlistStore } from '../store/wishlistStore';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose }) => {
  if (!product) return null;

  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || '');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [isZoomed, setIsZoomed] = useState(false);
  const [isAddedSuccess, setIsAddedSuccess] = useState(false);

  const addItemToCart = useCartStore((s) => s.addItem);
  const toggleWishlist = useWishlistStore((s) => s.toggleItem);
  const isWishlisted = useWishlistStore((s) => s.isWishlisted(product.id));

  // Initialize first available size
  useEffect(() => {
    const firstInStock = product.sizes.find((s) => s.inStock);
    if (firstInStock) {
      setSelectedSize(firstInStock.label);
    } else if (product.sizes.length > 0) {
      setSelectedSize(product.sizes[0].label);
    }
    setActiveImgIdx(0);
    setSelectedColor(product.colors[0]?.name || '');
    setQuantity(1);
    setIsZoomed(false);
  }, [product]);

  // Handle ESC key to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleAddToCart = () => {
    addItemToCart(product, selectedColor, selectedSize, quantity);
    setIsAddedSuccess(true);
    setTimeout(() => {
      setIsAddedSuccess(false);
      onClose();
    }, 1200);
  };

  const images = product.images.length > 0 ? product.images : ['https://picsum.photos/seed/look1/800/1000'];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/60 backdrop-blur-xs transition-opacity animate-fadeIn"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-product-title"
    >
      <div
        className="relative bg-[#faf8f5] text-stone-900 w-full max-w-4xl rounded-3xl overflow-hidden shadow-2xl border border-stone-200/80 my-8 animate-scaleIn"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2.5 rounded-full bg-stone-100/80 hover:bg-stone-200 text-stone-700 hover:text-stone-950 transition-all cursor-pointer"
          aria-label="Close dialog"
        >
          <X size={20} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left Column: Image Gallery with Zoom and Thumbnails */}
          <div className="p-6 sm:p-8 flex flex-col justify-between bg-stone-100/60 border-b md:border-b-0 md:border-r border-stone-200">
            {/* Main Stage Image */}
            <div
              className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden cursor-zoom-in bg-stone-200 shadow-inner group"
              onClick={() => setIsZoomed(!isZoomed)}
            >
              <img
                src={images[activeImgIdx]}
                alt={product.name}
                className={`w-full h-full object-cover object-top transition-transform duration-500 ${
                  isZoomed ? 'scale-150 cursor-zoom-out' : 'scale-100 group-hover:scale-105'
                }`}
              />
              <span className="absolute bottom-3 right-3 text-[10px] uppercase tracking-wider bg-black/60 text-white px-2.5 py-1 rounded-full backdrop-blur-xs pointer-events-none">
                {isZoomed ? 'Click to reset' : 'Click to zoom'}
              </span>
            </div>

            {/* Thumbnail Carousel / List */}
            {images.length > 1 && (
              <div className="flex items-center space-x-3 mt-4 overflow-x-auto pb-1 scrollbar-none">
                {images.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImgIdx(idx)}
                    className={`relative w-16 h-20 rounded-xl overflow-hidden border-2 transition-all flex-shrink-0 cursor-pointer ${
                      activeImgIdx === idx
                        ? 'border-[#c8553d] ring-2 ring-[#c8553d]/30 scale-102'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Photographer Attribution */}
            {product.photographer && (
              <div className="mt-4 text-[11px] text-stone-500 text-center">
                Photo by <span className="font-semibold">{product.photographer}</span> on{' '}
                <a
                  href={product.photographerUrl || 'https://unsplash.com'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-[#c8553d]"
                >
                  Unsplash / Pexels
                </a>
              </div>
            )}
          </div>

          {/* Right Column: Garment Specs, Swatches, Sizes, Cart Action */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              {/* Category & Badge */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold uppercase tracking-widest text-[#c8553d]">
                  {product.category}
                </span>
                {product.badge && (
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-stone-900 text-white px-3 py-0.5 rounded-full">
                    {product.badge}
                  </span>
                )}
              </div>

              {/* Title & Price */}
              <h2 id="modal-product-title" className="font-serif text-2xl sm:text-3xl text-stone-900 mb-2">
                {product.name}
              </h2>

              <div className="flex items-baseline space-x-3 mb-5">
                <span className="text-2xl font-bold text-stone-900">
                  ${product.price}
                </span>
                {product.oldPrice && (
                  <span className="text-lg text-stone-400 line-through">
                    ${product.oldPrice}
                  </span>
                )}
              </div>

              {/* Garment Description */}
              <p className="text-sm text-stone-600 leading-relaxed mb-6 font-light">
                {product.description}
              </p>

              {/* Color Selection */}
              <div className="mb-6">
                <label className="block text-xs uppercase tracking-wider font-semibold text-stone-700 mb-2.5">
                  Color: <span className="text-[#c8553d] font-normal">{selectedColor}</span>
                </label>
                <div className="flex items-center space-x-3">
                  {product.colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => {
                        setSelectedColor(c.name);
                        if (c.image) {
                          const idx = product.images.indexOf(c.image);
                          if (idx !== -1) setActiveImgIdx(idx);
                        }
                      }}
                      className={`w-7 h-7 rounded-full border transition-all cursor-pointer ${
                        selectedColor === c.name
                          ? 'ring-2 ring-[#c8553d] ring-offset-2 scale-110 border-transparent shadow-xs'
                          : 'border-stone-300 hover:scale-105'
                      }`}
                      style={{ backgroundColor: c.hex }}
                      title={c.name}
                      aria-label={`Select color ${c.name}`}
                    />
                  ))}
                </div>
              </div>

              {/* Size Selection */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2.5">
                  <label className="text-xs uppercase tracking-wider font-semibold text-stone-700">
                    Select Size
                  </label>
                  <span className="text-[11px] text-stone-400 underline cursor-pointer hover:text-stone-700">
                    Size Guide
                  </span>
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s.label}
                      disabled={!s.inStock}
                      onClick={() => setSelectedSize(s.label)}
                      className={`py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                        !s.inStock
                          ? 'bg-stone-100 text-stone-300 border border-stone-200 cursor-not-allowed line-through'
                          : selectedSize === s.label
                          ? 'bg-[#1c1c1c] text-white shadow-md'
                          : 'bg-white border border-stone-300 text-stone-800 hover:border-stone-900'
                      }`}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Stepper */}
              <div className="mb-6">
                <label className="block text-xs uppercase tracking-wider font-semibold text-stone-700 mb-2.5">
                  Quantity
                </label>
                <div className="inline-flex items-center border border-stone-300 bg-white rounded-xl overflow-hidden">
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    className="p-2.5 hover:bg-stone-100 text-stone-700 transition-colors cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus size={15} />
                  </button>
                  <span className="w-12 text-center text-sm font-semibold">{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    className="p-2.5 hover:bg-stone-100 text-stone-700 transition-colors cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus size={15} />
                  </button>
                </div>
              </div>
            </div>

            {/* CTAs: Add to Bag & Wishlist */}
            <div>
              <div className="flex gap-3 mb-6">
                <button
                  onClick={handleAddToCart}
                  disabled={isAddedSuccess}
                  className={`flex-1 py-4 px-6 rounded-2xl font-semibold uppercase tracking-widest text-xs flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer shadow-lg ${
                    isAddedSuccess
                      ? 'bg-emerald-600 text-white scale-[1.02]'
                      : 'bg-[#1c1c1c] hover:bg-[#c8553d] text-white'
                  }`}
                >
                  {isAddedSuccess ? (
                    <>
                      <Check size={18} />
                      <span>Added To Bag!</span>
                    </>
                  ) : (
                    <>
                      <span>Add To Bag</span>
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>

                <button
                  onClick={() => toggleWishlist(product)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer ${
                    isWishlisted
                      ? 'bg-[#c8553d] text-white border-[#c8553d]'
                      : 'border-stone-300 text-stone-800 hover:border-stone-900 bg-white'
                  }`}
                  aria-label="Toggle wishlist"
                >
                  <Heart size={20} className={isWishlisted ? 'fill-current' : ''} />
                </button>
              </div>

              {/* Reassurances / Perks */}
              <div className="grid grid-cols-3 gap-2 pt-4 border-t border-stone-200 text-stone-500 text-[11px]">
                <div className="flex items-center gap-1.5">
                  <Truck size={14} className="text-[#c8553d]" />
                  <span>Free shipping &gt;$100</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <RefreshCw size={14} className="text-[#c8553d]" />
                  <span>30-day returns</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-[#c8553d]" />
                  <span>Secure checkout</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
