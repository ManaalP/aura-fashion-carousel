import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';
import { looksData } from '../../data/looks';
import { LookPanel } from './LookPanel';
import { Timeline } from './Timeline';
import { Gallery } from './Gallery';
import { useUIStore } from '../../store/uiStore';

export const LookLineup: React.FC = () => {
  const { activeLookIndex, setActiveLookIndex, galleryOpen, setGalleryOpen } = useUIStore();
  const containerRef = useRef<HTMLDivElement>(null);
  const [dragOffset, setDragOffset] = useState(0);

  const activeLook = looksData[activeLookIndex];

  // Keyboard navigation (Left / Right arrow keys)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (galleryOpen) return;
      if (e.key === 'ArrowLeft') {
        setActiveLookIndex(Math.max(0, activeLookIndex - 1));
      } else if (e.key === 'ArrowRight') {
        setActiveLookIndex(Math.min(looksData.length - 1, activeLookIndex + 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeLookIndex, setActiveLookIndex, galleryOpen]);

  // Wheel scroll navigation
  const handleWheel = (e: React.WheelEvent) => {
    if (galleryOpen) return;
    if (Math.abs(e.deltaX) > 25 || Math.abs(e.deltaY) > 35) {
      if (e.deltaX > 25 || e.deltaY > 35) {
        if (activeLookIndex < looksData.length - 1) {
          setActiveLookIndex(activeLookIndex + 1);
        }
      } else if (e.deltaX < -25 || e.deltaY < -35) {
        if (activeLookIndex > 0) {
          setActiveLookIndex(activeLookIndex - 1);
        }
      }
    }
  };

  const handlePrev = () => {
    if (activeLookIndex > 0) setActiveLookIndex(activeLookIndex - 1);
  };

  const handleNext = () => {
    if (activeLookIndex < looksData.length - 1) setActiveLookIndex(activeLookIndex + 1);
  };

  return (
    <div
      className="relative w-full h-screen min-h-[700px] flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#f2f2f0] via-[#eeeee9] to-[#e8e8e4] text-[#0a0a0a] pt-18 sm:pt-20 select-none"
      onWheel={handleWheel}
      ref={containerRef}
    >
      {/* Top Headline Section */}
      <div className="px-6 sm:px-12 z-20">
        <h1 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-stone-900 leading-none">
          Try the Look.
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 font-light mt-1.5 max-w-md">
          Go bonkers, stylers need to go fun. This is part to see the pieces.
        </p>
      </div>

      {/* Center Depth-of-Field Coverflow Stage & Right Panel */}
      <div className="flex-1 flex flex-col lg:flex-row items-center justify-between w-full overflow-hidden relative">
        {/* Model Carousel Stage */}
        <div className="flex-1 w-full h-full relative flex items-center justify-center overflow-hidden py-4">
          <motion.div
            className="flex items-center justify-center cursor-grab active:cursor-grabbing w-full h-full relative"
            drag="x"
            dragConstraints={{ left: -150, right: 150 }}
            onDrag={(_, info) => setDragOffset(info.offset.x)}
            onDragEnd={(_, info) => {
              if (info.offset.x < -40 && activeLookIndex < looksData.length - 1) {
                setActiveLookIndex(activeLookIndex + 1);
              } else if (info.offset.x > 40 && activeLookIndex > 0) {
                setActiveLookIndex(activeLookIndex - 1);
              }
              setDragOffset(0);
            }}
          >
            {looksData.map((look, idx) => {
              // Distance d from active index (fractional during drag for continuous falloff)
              const d = idx - activeLookIndex - dragOffset / 280;
              const absD = Math.abs(d);

              // Depth-of-field formulas from spec:
              // scale: 1 - 0.06 * d
              // opacity: 1 - 0.22 * d
              // blur: 1.5 * d px
              // saturate: 1 - 0.15 * d
              const scale = Math.max(0.65, 1 - 0.07 * absD);
              const opacity = Math.max(0.08, 1 - 0.24 * absD);
              const blur = Math.min(16, 2.2 * absD);
              const saturation = Math.max(0.2, 1 - 0.18 * absD);
              const translateX = d * 210; // spacing between model cutouts
              const zIndex = Math.round(50 - absD * 10);
              const isActive = idx === activeLookIndex;

              return (
                <motion.div
                  key={look.id}
                  className="absolute bottom-6 flex flex-col items-center justify-end will-change-[transform,filter]"
                  style={{
                    zIndex,
                    filter: `blur(${blur}px) saturate(${saturation})`,
                  }}
                  animate={{
                    x: translateX,
                    scale,
                    opacity,
                  }}
                  transition={{
                    type: 'spring',
                    stiffness: 140,
                    damping: 22,
                    mass: 0.9,
                  }}
                  onClick={() => {
                    if (isActive) {
                      setGalleryOpen(true);
                    } else {
                      setActiveLookIndex(idx);
                    }
                  }}
                >
                  {/* Model Cutout Image */}
                  <div className="relative h-[48vh] sm:h-[58vh] max-h-[640px] aspect-[9/16] flex items-center justify-center group">
                    <motion.div
                      layoutId={`model-container-${look.id}`}
                      className="relative w-full h-full flex items-center justify-center"
                    >
                      <img
                        src={look.image}
                        alt={look.label}
                        className="w-full h-full object-contain object-bottom pointer-events-none drop-shadow-xl select-none"
                      />

                      {/* Soft Ground Shadow Ellipse */}
                      <div className="absolute -bottom-3 inset-x-8 h-5 bg-black/20 blur-md rounded-full pointer-events-none" />

                      {/* Floating Circular "VIEW" Button on Torso of Active Model */}
                      {isActive && (
                        <motion.button
                          initial={{ scale: 0, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0, opacity: 0 }}
                          onClick={(e) => {
                            e.stopPropagation();
                            setGalleryOpen(true);
                          }}
                          className="absolute top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/90 backdrop-blur-md border border-stone-400/80 shadow-xl flex items-center justify-center font-bold text-[10px] uppercase tracking-widest text-stone-900 transition-all hover:scale-115 hover:bg-black hover:text-white cursor-pointer z-30"
                          aria-label="View interactive lookbook"
                        >
                          <div className="flex flex-col items-center">
                            <Eye size={14} className="mb-0.5" />
                            <span>VIEW</span>
                          </div>
                        </motion.button>
                      )}
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Right Outfit Side Panel (Desktop right sidebar, mobile bottom drawer) */}
        <div className="w-full lg:w-auto flex">
          <LookPanel look={activeLook} />
        </div>
      </div>

      {/* Bottom Timeline Scrubber */}
      <div className="px-6 sm:px-12 pb-5 z-20">
        <Timeline
          looks={looksData}
          activeIndex={activeLookIndex}
          onSelect={setActiveLookIndex}
          onPrev={handlePrev}
          onNext={handleNext}
        />
      </div>

      {/* Expanded Outfit Gallery Modal */}
      {galleryOpen && (
        <Gallery look={activeLook} onClose={() => setGalleryOpen(false)} />
      )}
    </div>
  );
};
