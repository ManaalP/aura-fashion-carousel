import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, SlidersHorizontal } from 'lucide-react';
import { sneakersData } from '../../data/sneakers';
import { useMouseParallax } from '../../hooks/useMouseParallax';
import { SizeGrid } from './SizeGrid';
import { SneakerDetail } from './SneakerDetail';
import { useUIStore } from '../../store/uiStore';

export const SneakerCloud: React.FC = () => {
  const {
    selectedSneakerId,
    setSelectedSneakerId,
    hoveredSneakerId,
    setHoveredSneakerId,
    detailSneakerOpen,
    setDetailSneakerOpen,
  } = useUIStore();

  const [activeSneakerIndex, setActiveSneakerIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  const mousePos = useMouseParallax(18);

  const heroSneaker =
    sneakersData.find((s) => s.id === (hoveredSneakerId || selectedSneakerId)) ||
    sneakersData[activeSneakerIndex];

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const idx = parseInt(e.target.value, 10);
    setActiveSneakerIndex(idx);
    setSelectedSneakerId(sneakersData[idx].id);
  };

  return (
    <div className="relative w-full h-screen min-h-[700px] flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#f2f2f0] via-[#ecece8] to-[#e6e6e0] text-[#0a0a0a] pt-18 sm:pt-20 select-none">
      {/* Top Sneaker Category Bar */}
      <div className="px-6 sm:px-12 flex items-center justify-between z-20">
        <div className="flex items-center space-x-2 text-xs font-mono font-semibold text-stone-500">
          <span>01 — 06</span>
          <span>/</span>
          <span className="uppercase text-stone-900 tracking-wider">SNKRS VAULT</span>
        </div>
      </div>

      {/* Center 3D Floating Cloud Stage */}
      <div className="flex-1 max-w-7xl mx-auto w-full px-6 sm:px-12 relative flex items-center justify-between">
        {/* Left Side: Dynamic Bold Headline with Blur-Swap */}
        <div className="z-20 max-w-md">
          <span className="font-mono text-xs font-bold text-stone-500 block mb-2">
            {heroSneaker.code}
          </span>

          <AnimatePresence mode="wait">
            <motion.div
              key={heroSneaker.name}
              initial={{ opacity: 0, filter: 'blur(16px)', y: 8 }}
              animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              exit={{ opacity: 0, filter: 'blur(14px)', y: -8 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <h2 className="font-sans font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tighter text-stone-900 leading-[0.95] mb-2 uppercase">
                {heroSneaker.name}
              </h2>
            </motion.div>
          </AnimatePresence>

          <p className="font-mono text-base font-bold text-stone-900 mb-4">
            ${heroSneaker.price.toFixed(2)}
          </p>

          <button
            onClick={() => setDetailSneakerOpen(true)}
            className="inline-flex items-center space-x-1.5 text-xs uppercase tracking-widest font-bold text-stone-900 hover:text-[#c8553d] transition-colors border-b-2 border-stone-900 hover:border-[#c8553d] pb-0.5 cursor-pointer group"
          >
            <span>View details</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Floating Sneakers in Diagonal/Orbit Composition */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {sneakersData.map((sneaker, idx) => {
            const isHero = sneaker.id === heroSneaker.id;
            const isHovered = hoveredSneakerId === sneaker.id;

            // Parallax offset based on depth
            const px = mousePos.x * sneaker.pose.depth;
            const py = mousePos.y * sneaker.pose.depth;

            return (
              <motion.div
                key={sneaker.id}
                className="absolute pointer-events-auto cursor-pointer will-change-transform"
                style={{
                  left: `calc(50% + ${sneaker.pose.x}%)`,
                  top: `calc(50% + ${sneaker.pose.y}%)`,
                  zIndex: Math.round(sneaker.pose.depth * 50),
                }}
                animate={{
                  x: px,
                  y: [py - 6, py + 6, py - 6], // subtle idle float
                  rotate: sneaker.pose.rot,
                  scale: isHero ? sneaker.pose.scale * 1.15 : isHovered ? sneaker.pose.scale * 1.1 : sneaker.pose.scale,
                  filter:
                    hoveredSneakerId && !isHovered && !isHero
                      ? 'blur(2px) opacity(0.55)'
                      : 'blur(0px) opacity(1)',
                }}
                transition={{
                  y: {
                    duration: 4.5 + idx * 0.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  },
                  scale: { type: 'spring', stiffness: 260, damping: 20 },
                  filter: { duration: 0.25 },
                }}
                onMouseEnter={() => setHoveredSneakerId(sneaker.id)}
                onMouseLeave={() => setHoveredSneakerId(null)}
                onClick={() => {
                  setSelectedSneakerId(sneaker.id);
                  setDetailSneakerOpen(true);
                }}
              >
                {/* Sneaker Image */}
                <div className="relative w-44 sm:w-60 lg:w-72 aspect-[4/3] flex items-center justify-center group">
                  <img
                    src={sneaker.image}
                    alt={sneaker.name}
                    className="w-full h-full object-contain mix-blend-multiply drop-shadow-2xl transition-transform group-hover:scale-105"
                  />

                  {/* Soft elliptical drop shadow */}
                  <div className="absolute -bottom-2 inset-x-6 h-5 bg-black/25 blur-md rounded-full pointer-events-none" />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Bottom Controls Bar: Slider Track on Center & Quick Size Grid on Right */}
      <div className="px-6 sm:px-12 pb-6 flex flex-col sm:flex-row items-center justify-between gap-6 z-20">
        {/* Slider Track to Orbit Through Shoes */}
        <div className="flex items-center space-x-3 w-full sm:w-80">
          <SlidersHorizontal size={15} className="text-stone-400" />
          <input
            type="range"
            min="0"
            max={sneakersData.length - 1}
            value={activeSneakerIndex}
            onChange={handleSliderChange}
            className="w-full h-1.5 bg-stone-300 rounded-lg appearance-none cursor-pointer accent-[#0a0a0a]"
            aria-label="Orbit shoe showcase"
          />
          <span className="font-mono text-xs font-semibold text-stone-500">
            0{activeSneakerIndex + 1}
          </span>
        </div>

        {/* Quick Size Grid on Bottom Right */}
        <div className="hidden sm:block">
          <SizeGrid
            sizes={heroSneaker.sizes}
            selectedSize={selectedSize}
            onSelectSize={(s) => {
              setSelectedSize(s);
              setDetailSneakerOpen(true);
            }}
            compact
          />
        </div>
      </div>

      {/* Detail Split View Overlay */}
      {detailSneakerOpen && (
        <SneakerDetail
          sneaker={heroSneaker}
          onClose={() => setDetailSneakerOpen(false)}
          onSelectSneaker={(s) => setSelectedSneakerId(s.id)}
        />
      )}
    </div>
  );
};
