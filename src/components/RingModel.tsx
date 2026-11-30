import React from 'react';
import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';
import { Look } from '../data/looks';
import { RingModelTransform } from '../hooks/useRingMath';

interface RingModelProps {
  look: Look;
  transform: RingModelTransform;
  isFront: boolean;
  onSelect: () => void;
  onOpenGallery: () => void;
}

export const RingModel: React.FC<RingModelProps> = ({
  look,
  transform,
  isFront,
  onSelect,
  onOpenGallery,
}) => {
  const { x, y, scale, blur, opacity, zIndex, saturate, rotateY } = transform;

  return (
    <div
      className="absolute bottom-16 sm:bottom-20 left-1/2 flex flex-col items-center justify-end select-none will-change-[transform,filter]"
      style={{
        zIndex,
        transformOrigin: '50% 100%', // Anchor feet on the ring floor line
        transform: `translate3d(calc(-50% + ${x}px), ${y}px, 0) scale(${scale}) rotateY(${rotateY}deg)`,
        filter: `blur(${blur}px) saturate(${saturate})`,
        opacity,
        transition: 'filter 0.15s ease-out, opacity 0.15s ease-out',
      }}
      onClick={isFront ? onOpenGallery : onSelect}
    >
      {/* Model Cutout Container: Uniform 58vh height, feet anchored at bottom */}
      <div className="relative h-[48vh] sm:h-[58vh] max-h-[640px] aspect-[700/1500] flex items-center justify-center group cursor-pointer">
        <motion.div
          layoutId={`model-container-${look.id}`}
          className="relative w-full h-full flex items-center justify-center"
        >
          {/* Transparent PNG Cutout - renders directly on studio background */}
          <img
            src={look.image}
            alt={look.label}
            loading={look.id === 'look-01' || look.id === 'look-02' ? 'eager' : 'lazy'}
            decoding="async"
            className="w-full h-full object-contain object-bottom pointer-events-none drop-shadow-xl"
            onError={(e) => {
              // SVG Silhouette fallback if PNG is missing
              const target = e.target as HTMLImageElement;
              target.onerror = null;
              target.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 700 1500' width='700' height='1500'><ellipse cx='350' cy='200' rx='70' ry='90' fill='%23333333'/><path d='M230 310 Q350 290 470 310 L490 730 L210 730 Z' fill='%23444444'/><rect x='230' y='730' width='105' height='640' rx='20' fill='%23555555'/><rect x='365' y='730' width='105' height='640' rx='20' fill='%23555555'/><ellipse cx='280' cy='1400' rx='60' ry='25' fill='%23111111'/><ellipse cx='420' cy='1400' rx='60' ry='25' fill='%23111111'/></svg>";
            }}
          />

          {/* Scaled Contact Shadow directly under feet */}
          <div
            className="absolute -bottom-2 inset-x-4 h-6 bg-black/25 blur-md rounded-full pointer-events-none transition-opacity"
            style={{ opacity: Math.max(0.2, transform.depth) }}
          />

          {/* 56px Circular "VIEW" Button on Front Active Model */}
          {isFront && (
            <motion.button
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 280, damping: 22 }}
              onClick={(e) => {
                e.stopPropagation();
                onOpenGallery();
              }}
              className="absolute top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/95 backdrop-blur-md border border-stone-400/80 shadow-2xl flex items-center justify-center font-bold text-[10px] uppercase tracking-widest text-stone-900 transition-all hover:scale-115 hover:bg-[#0a0a0a] hover:text-white cursor-pointer z-30 ring-4 ring-black/5"
              aria-label="View interactive lookbook"
            >
              <div className="flex flex-col items-center">
                <Eye size={13} className="mb-0.5" />
                <span>VIEW</span>
              </div>
            </motion.button>
          )}
        </motion.div>
      </div>
    </div>
  );
};
