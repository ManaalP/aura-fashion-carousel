import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';
import { Look } from '../../data/looks';
import { LookPanel } from './LookPanel';

interface GalleryProps {
  look: Look;
  onClose: () => void;
}

export const Gallery: React.FC<GalleryProps> = ({ look, onClose }) => {
  const [highlightItemId, setHighlightItemId] = useState<string | null>(null);

  // Close on Escape key
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-[#f2f2f0] flex flex-col justify-between overflow-hidden"
    >
      {/* Top Header Bar */}
      <header className="px-6 sm:px-12 py-5 flex items-center justify-between border-b border-stone-300/60 bg-[#f2f2f0]/80 backdrop-blur-md z-30">
        <div>
          <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#c8553d] block mb-0.5">
            LOOK {look.code}
          </span>
          <h2 className="font-sans font-bold text-lg sm:text-xl text-stone-900 tracking-tight">
            {look.label}
          </h2>
        </div>

        <button
          onClick={onClose}
          className="w-10 h-10 rounded-full bg-white hover:bg-stone-200 border border-stone-300 flex items-center justify-center text-stone-900 shadow-2xs transition-all cursor-pointer hover:scale-105 active:scale-95"
          aria-label="Close Gallery View"
        >
          <X size={19} />
        </button>
      </header>

      {/* Main Stage: Centered Model with Hotspots & Right Shopping Panel */}
      <div className="flex-1 flex flex-col lg:flex-row items-center justify-between overflow-hidden relative">
        {/* Center Model Showcase Stage */}
        <div className="flex-1 w-full h-full flex flex-col items-center justify-center relative p-4 sm:p-8">
          <div className="relative h-[65vh] sm:h-[75vh] max-h-[820px] aspect-[9/16] sm:aspect-[3/4] flex items-center justify-center">
            {/* Model Image with shared layoutId */}
            <motion.div
              layoutId={`model-container-${look.id}`}
              className="relative w-full h-full flex items-center justify-center"
              transition={{ type: 'spring', stiffness: 140, damping: 22, mass: 0.9 }}
            >
              <img
                src={look.image}
                alt={look.label}
                className="w-full h-full object-contain object-bottom drop-shadow-2xl select-none"
              />

              {/* Ground Shadow */}
              <div className="absolute -bottom-4 inset-x-12 h-6 bg-black/25 blur-md rounded-full pointer-events-none" />

              {/* Shoppable Hotspot Dots (1, 2, 3...) */}
              {look.items.map((item, idx) => {
                const isHovered = highlightItemId === item.id;
                return (
                  <div
                    key={item.id}
                    className="absolute z-30 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                    style={{ left: `${item.hotspot.x}%`, top: `${item.hotspot.y}%` }}
                    onMouseEnter={() => {
                      setHighlightItemId(item.id);
                    }}
                    onMouseLeave={() => {
                      setHighlightItemId(null);
                    }}
                    onClick={() => {
                      setHighlightItemId(item.id);
                    }}
                  >
                    {/* Pulsing Outer Ring */}
                    <span className="absolute -inset-2 rounded-full border border-black/40 animate-ping pointer-events-none" />

                    {/* Numbered Pill Dot */}
                    <div
                      className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-300 shadow-md ${
                        isHovered
                          ? 'bg-[#0a0a0a] text-white scale-125 ring-4 ring-black/20'
                          : 'bg-white/95 text-stone-900 border border-stone-300 hover:scale-110'
                      }`}
                    >
                      {idx + 1}
                    </div>

                    {/* Tooltip Card */}
                    <AnimatePresence>
                      {isHovered && (
                        <motion.div
                          initial={{ opacity: 0, y: 6, scale: 0.92 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 6, scale: 0.92 }}
                          transition={{ duration: 0.18 }}
                          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 bg-[#0a0a0a] text-white py-2 px-3.5 rounded-xl shadow-xl whitespace-nowrap z-40 pointer-events-none border border-white/10"
                        >
                          <p className="text-[11px] font-semibold">{item.name}</p>
                          <p className="text-[10px] font-mono text-[#c8553d] font-bold">
                            ${item.price.toFixed(2)}
                          </p>
                          {/* Down arrow */}
                          <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-[#0a0a0a]" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </motion.div>
          </div>

          {/* Bottom Tap Instruction */}
          <div className="mt-4 flex items-center space-x-2 text-[10px] font-mono tracking-[0.25em] text-stone-500 uppercase">
            <Sparkles size={12} className="text-[#c8553d]" />
            <span>Tap a dot to shop the piece</span>
          </div>
        </div>

        {/* Right Outfit Sidebar */}
        <div className="w-full lg:w-auto h-auto lg:h-full flex">
          <LookPanel look={look} highlightItemId={highlightItemId} />
        </div>
      </div>
    </motion.div>
  );
};
