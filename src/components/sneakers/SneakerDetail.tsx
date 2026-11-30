import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, ArrowRight, ShieldCheck } from 'lucide-react';
import { Sneaker, sneakersData } from '../../data/sneakers';
import { SizeGrid } from './SizeGrid';
import { ThumbRow } from './ThumbRow';
import { useBagStore } from '../../store/bagStore';

interface SneakerDetailProps {
  sneaker: Sneaker;
  onClose: () => void;
  onSelectSneaker: (s: Sneaker) => void;
}

export const SneakerDetail: React.FC<SneakerDetailProps> = ({
  sneaker,
  onClose,
  onSelectSneaker,
}) => {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [isAdded, setIsAdded] = useState(false);
  const [hopAnimation, setHopAnimation] = useState(false);

  const addItemToBag = useBagStore((s) => s.addItem);

  const currentIndex = sneakersData.findIndex((s) => s.id === sneaker.id);

  // Close on Escape
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addItemToBag({
      id: sneaker.id,
      name: sneaker.name,
      price: sneaker.price,
      thumb: sneaker.image,
    }, selectedSize);
    setIsAdded(true);
    setHopAnimation(true);
    setTimeout(() => setHopAnimation(false), 600);
    setTimeout(() => setIsAdded(false), 1600);
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      onSelectSneaker(sneakersData[currentIndex - 1]);
      setSelectedSize(null);
    }
  };

  const handleNext = () => {
    if (currentIndex < sneakersData.length - 1) {
      onSelectSneaker(sneakersData[currentIndex + 1]);
      setSelectedSize(null);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-[#f2f2f0] flex flex-col justify-between overflow-hidden"
    >
      {/* Top Bar */}
      <header className="px-6 sm:px-12 py-5 flex items-center justify-between border-b border-stone-300/60 bg-[#f2f2f0]/80 backdrop-blur-md z-30">
        <div className="flex items-center space-x-3">
          <span className="font-mono text-xs font-bold text-stone-500">
            {sneaker.code}
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-stone-300" />
          <span className="text-xs font-bold uppercase tracking-widest text-[#c8553d]">
            Product Details
          </span>
        </div>

        <button
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-white hover:bg-stone-200 border border-stone-300 flex items-center justify-center text-stone-900 shadow-2xs transition-all cursor-pointer hover:scale-105 active:scale-95"
          aria-label="Close details"
        >
          <X size={19} />
        </button>
      </header>

      {/* Main Split: Large Profile on Left, Info & Sizes on Right */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-6 sm:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center overflow-hidden">
        {/* Left Side: Large Sneaker Profile with Motion-Blur Dissolve */}
        <div className="lg:col-span-7 flex flex-col items-center justify-center relative py-8">
          <div className="relative w-full max-w-[560px] aspect-[4/3] flex items-center justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={sneaker.id}
                initial={{ opacity: 0, filter: 'blur(24px)', scale: 0.94 }}
                animate={{
                  opacity: 1,
                  filter: 'blur(0px)',
                  scale: 1,
                  y: hopAnimation ? -16 : 0,
                }}
                exit={{ opacity: 0, filter: 'blur(20px)', scale: 0.95 }}
                transition={{
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                  y: { type: 'spring', stiffness: 300, damping: 20 },
                }}
                className="relative w-full h-full flex items-center justify-center"
              >
                <img
                  src={sneaker.image}
                  alt={sneaker.name}
                  className="w-full h-full object-contain mix-blend-multiply drop-shadow-2xl select-none"
                />

                {/* Soft ground contact shadow */}
                <div className="absolute -bottom-4 inset-x-14 h-8 bg-black/20 blur-lg rounded-full pointer-events-none" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Right Side: Blur-Dissolve Headline, Pricing, Sizes, and Button */}
        <div className="lg:col-span-5 flex flex-col justify-center max-w-md">
          {/* Animated Headline */}
          <AnimatePresence mode="wait">
            <motion.div
              key={sneaker.name}
              initial={{ opacity: 0, filter: 'blur(20px)', y: 12 }}
              animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              exit={{ opacity: 0, filter: 'blur(16px)', y: -10 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-stone-500 block mb-1">
                {sneaker.subtitle}
              </span>
              <h2 className="font-sans font-extrabold text-3xl sm:text-4xl text-stone-900 tracking-tight leading-none mb-3">
                {sneaker.name}
              </h2>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-baseline space-x-3 mb-6">
            <span className="font-mono text-2xl font-bold text-stone-900">
              ${sneaker.price.toFixed(2)}
            </span>
            <span className="text-xs text-stone-500 font-light">Taxes included</span>
          </div>

          <p className="text-xs text-stone-600 font-light leading-relaxed mb-6">
            {sneaker.details}
          </p>

          {/* Size Selection Grid */}
          <div className="mb-6">
            <SizeGrid
              sizes={sneaker.sizes}
              selectedSize={selectedSize}
              onSelectSize={setSelectedSize}
            />
          </div>

          {/* State-Transforming Action Button: Grey 'Select a size' -> Black 'Add to bag' */}
          <button
            onClick={handleAddToCart}
            disabled={!selectedSize}
            className={`w-full py-4 px-6 rounded-2xl font-semibold uppercase tracking-wider text-xs flex items-center justify-center gap-2 transition-all duration-300 shadow-md ${
              !selectedSize
                ? 'bg-stone-300 text-stone-500 cursor-not-allowed'
                : isAdded
                ? 'bg-emerald-600 text-white scale-[1.02] cursor-pointer'
                : 'bg-[#0a0a0a] hover:bg-stone-800 text-white cursor-pointer active:scale-98'
            }`}
          >
            {isAdded ? (
              <>
                <Check size={16} />
                <span>Added to Bag!</span>
              </>
            ) : !selectedSize ? (
              <span>Select a size</span>
            ) : (
              <>
                <span>Add to bag</span>
                <ArrowRight size={15} />
              </>
            )}
          </button>

          <div className="mt-4 flex items-center space-x-1.5 text-[11px] text-stone-500">
            <ShieldCheck size={14} className="text-[#c8553d]" />
            <span>Guaranteed 100% authentic with original verification tag</span>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Thumbnails & Pagination */}
      <footer className="px-6 sm:px-12 py-5 border-t border-stone-300/60 bg-[#f2f2f0]/80 backdrop-blur-md z-30">
        <ThumbRow
          sneakers={sneakersData}
          activeSneakerId={sneaker.id}
          onSelect={(s) => {
            onSelectSneaker(s);
            setSelectedSize(null);
          }}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      </footer>
    </motion.div>
  );
};
