import React, { useRef, useState, useEffect } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  MotionValue,
  AnimatePresence,
} from 'framer-motion';
import { Eye, X, Sparkles } from 'lucide-react';
import { looksData, Look } from '../data/looks';
import { LookPanel } from './looks/LookPanel';
import { Timeline } from './looks/Timeline';
import { useUIStore } from '../store/uiStore';

const N = looksData.length; // 8

interface RingModelProps {
  look: Look;
  index: number;
  rot: MotionValue<number>;
  stageW: number;
  stageH: number;
  isFront: boolean;
  onSelect: () => void;
  onOpenGallery: (rect: DOMRect) => void;
}

const RingModel: React.FC<RingModelProps> = ({
  look,
  index,
  rot,
  stageW,
  stageH,
  isFront,
  onSelect,
  onOpenGallery,
}) => {
  const modelWrapperRef = useRef<HTMLDivElement>(null);

  // 1. Shortest signed distance d in [-N/2, N/2]
  const dValue = useTransform(rot, (r) => {
    return ((((index - r + N / 2) % N) + N) % N) - N / 2;
  });

  // 2. theta = d/N * 2pi
  const thetaValue = useTransform(dValue, (d) => (d / N) * 2 * Math.PI);

  // 3. depth = (cos(theta) + 1) / 2
  const depthValue = useTransform(thetaValue, (th) => (Math.cos(th) + 1) / 2);

  // 4. x = sin(theta) * 0.36 * stageWidth
  const xValue = useTransform(thetaValue, (th) => Math.sin(th) * 0.36 * stageW);

  // 5. y = -(1 - depth) * 0.12 * stageHeight
  const yValue = useTransform(depthValue, (dp) => -(1 - dp) * 0.12 * stageH);

  // 6. scale = 0.52 + 0.48 * depth^1.2
  const scaleValue = useTransform(depthValue, (dp) => 0.52 + 0.48 * Math.pow(dp, 1.2));

  // 7. Visibility & Opacity
  const visibilityValue = useTransform(depthValue, (dp) => (dp < 0.2 ? 'hidden' : 'visible'));

  const overallOpacityValue = useTransform(depthValue, (dp) => {
    if (dp < 0.2) return 0;
    const t = Math.min(1, Math.max(0, (dp - 0.2) / 0.3));
    return 0.15 + 0.85 * Math.pow(t, 1.2);
  });

  const sharpOpacityValue = useTransform(depthValue, (dp) => Math.pow(dp, 1.5));
  const blurOpacityValue = useTransform(depthValue, (dp) => Math.max(0, 1 - Math.pow(dp, 1.5)));

  // 8. zIndex
  const zIndexValue = useTransform(depthValue, (dp) => Math.round(dp * 100));

  const shadowOpacityValue = useTransform(depthValue, (dp) => (dp < 0.2 ? 0 : Math.pow(dp, 1.5) * 0.3));

  const handleFrontClick = () => {
    if (modelWrapperRef.current) {
      const rect = modelWrapperRef.current.getBoundingClientRect();
      onOpenGallery(rect);
    }
  };

  return (
    <motion.div
      style={{
        position: 'absolute',
        bottom: 0,
        left: '50%',
        x: xValue,
        y: yValue,
        scale: scaleValue,
        opacity: overallOpacityValue,
        visibility: visibilityValue,
        zIndex: zIndexValue,
        transformOrigin: '50% 100%',
        willChange: 'transform, opacity',
      }}
      className="flex flex-col items-center justify-end select-none"
      onClick={isFront ? handleFrontClick : onSelect}
    >
      <div
        ref={modelWrapperRef}
        className="relative h-[54vh] sm:h-[60vh] max-h-[680px] aspect-[700/1500] flex items-center justify-center cursor-pointer"
      >
        {/* Contact ground shadow */}
        <motion.div
          style={{ opacity: shadowOpacityValue }}
          className="absolute -bottom-2 inset-x-6 h-5 bg-black/40 blur-md rounded-full pointer-events-none"
        />

        {/* Sharp layer */}
        <motion.img
          src={look.image}
          alt={look.label}
          loading={index < 3 ? 'eager' : 'lazy'}
          decoding="async"
          style={{ opacity: sharpOpacityValue, willChange: 'opacity' }}
          className="absolute inset-0 w-full h-full object-contain object-bottom pointer-events-none drop-shadow-lg"
        />

        {/* Static blurred layer */}
        <motion.img
          src={look.image}
          alt=""
          loading="lazy"
          decoding="async"
          style={{
            opacity: blurOpacityValue,
            filter: 'blur(8px) saturate(0.6)',
            willChange: 'opacity',
          }}
          className="absolute inset-0 w-full h-full object-contain object-bottom pointer-events-none drop-shadow-md"
        />

        {/* VIEW button */}
        {isFront && (
          <div
            onClick={(e) => {
              e.stopPropagation();
              handleFrontClick();
            }}
            className="absolute top-[42%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-full bg-white/95 backdrop-blur-md border border-stone-400/80 shadow-2xl flex items-center justify-center font-bold text-[10px] uppercase tracking-widest text-stone-900 transition-transform hover:scale-110 hover:bg-[#0a0a0a] hover:text-white cursor-pointer z-30"
            aria-label="View look details"
          >
            <div className="flex flex-col items-center">
              <Eye size={14} className="mb-0.5" />
              <span>VIEW</span>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export const CircularCarousel: React.FC = () => {
  const { activeLookIndex, setActiveLookIndex, galleryOpen, setGalleryOpen } = useUIStore();

  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const [stageDimensions, setStageDimensions] = useState({ w: 900, h: 600 });
  const [initialRect, setInitialRect] = useState<DOMRect | null>(null);
  const [highlightItemId, setHighlightItemId] = useState<string | null>(null);

  // Unbounded float MotionValues
  const target = useMotionValue(0);
  const rot = useSpring(target, { stiffness: 120, damping: 26, mass: 0.9 });

  // Interaction refs
  const isDraggingRef = useRef(false);
  const dragStartTargetRef = useRef(0);
  const dragStartXRef = useRef(0);
  const wheelTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // AUTO ROTATION REFS
  const isPointerInsideStageRef = useRef(false);
  const lastInteractionRef = useRef(Date.now());
  const touchPauseResumeDelayRef = useRef(1500);

  // Check reduced motion
  const prefersReducedMotion = typeof window !== 'undefined'
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

  // Track stage dimensions
  useEffect(() => {
    const updateSize = () => {
      if (stageRef.current) {
        setStageDimensions({
          w: stageRef.current.offsetWidth,
          h: stageRef.current.offsetHeight,
        });
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // Update front look index on rot change
  useEffect(() => {
    let lastFront = -1;
    const unsubscribe = rot.on('change', (latest) => {
      const front = ((((Math.round(latest) % N) + N) % N));
      if (front !== lastFront) {
        lastFront = front;
        setActiveLookIndex(front);
      }
    });
    return () => unsubscribe();
  }, [rot, setActiveLookIndex]);

  const markInteraction = () => {
    lastInteractionRef.current = Date.now();
  };

  // Shortest signed path helper
  const navigateByShortestPath = (targetIndex: number) => {
    markInteraction();
    const currentTarget = target.get();
    const currentSlot = Math.round(currentTarget);
    const currentNormalized = ((((currentSlot % N) + N) % N));

    let diff = targetIndex - currentNormalized;
    if (diff > N / 2) diff -= N;
    if (diff < -N / 2) diff += N;

    target.set(currentSlot + diff);
  };

  // 1. DRAG
  const handlePointerDown = (e: React.PointerEvent) => {
    if (galleryOpen) return;
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    isDraggingRef.current = true;
    dragStartTargetRef.current = target.get();
    dragStartXRef.current = e.clientX;
    markInteraction();
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    markInteraction();
    const dx = e.clientX - dragStartXRef.current;
    const slotDelta = -dx / (stageDimensions.w / 5);
    target.set(dragStartTargetRef.current + slotDelta);
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    (e.target as HTMLElement).releasePointerCapture?.(e.pointerId);
    target.set(Math.round(target.get()));
    markInteraction();
  };

  // 2. NATIVE WHEEL
  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    const handleWheelNative = (e: WheelEvent) => {
      if (galleryOpen) return;
      e.preventDefault();
      markInteraction();

      const isTrackpad = Math.abs(e.deltaY) < 50 && !Number.isInteger(e.deltaY);
      const factor = isTrackpad ? 500 : 300;
      let slotDelta = e.deltaY / factor;
      slotDelta = Math.max(-0.35, Math.min(0.35, slotDelta));

      target.set(target.get() + slotDelta);

      if (wheelTimerRef.current) clearTimeout(wheelTimerRef.current);
      wheelTimerRef.current = setTimeout(() => {
        target.set(Math.round(target.get()));
      }, 120);
    };

    stageEl.addEventListener('wheel', handleWheelNative, { passive: false });
    return () => stageEl.removeEventListener('wheel', handleWheelNative);
  }, [galleryOpen, target]);

  // 3. ARROWS & KEYS
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (galleryOpen) return;
      if (e.key === 'ArrowRight') {
        markInteraction();
        target.set(Math.round(target.get()) + 1);
      } else if (e.key === 'ArrowLeft') {
        markInteraction();
        target.set(Math.round(target.get()) - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [galleryOpen, target]);

  // 4. AUTO ROTATION (Single interval, ref-based conditions)
  useEffect(() => {
    if (prefersReducedMotion) return;

    const interval = setInterval(() => {
      const now = Date.now();
      const delay = touchPauseResumeDelayRef.current;
      const isIdleEnough = now - lastInteractionRef.current >= delay;
      const isTabVisible = typeof document !== 'undefined' && document.visibilityState === 'visible';

      if (
        !isPointerInsideStageRef.current &&
        !isDraggingRef.current &&
        isIdleEnough &&
        !galleryOpen &&
        isTabVisible
      ) {
        target.set(Math.round(target.get()) + 1);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [galleryOpen, target, prefersReducedMotion]);

  // Pointer & Touch handlers on stage
  const handleStagePointerEnter = () => {
    isPointerInsideStageRef.current = true;
    touchPauseResumeDelayRef.current = 1500;
    markInteraction();
  };

  const handleStagePointerLeave = () => {
    isPointerInsideStageRef.current = false;
    touchPauseResumeDelayRef.current = 1500;
    markInteraction();
  };

  const handleStageTouchStart = () => {
    markInteraction();
    touchPauseResumeDelayRef.current = 3000;
  };

  const handleStageTouchEnd = () => {
    markInteraction();
    touchPauseResumeDelayRef.current = 3000;
  };

  // Gallery Open / Close handlers
  const handleOpenGallery = (rect: DOMRect) => {
    setInitialRect(rect);
    setGalleryOpen(true);
  };

  const handleCloseGallery = () => {
    setGalleryOpen(false);
    setHighlightItemId(null);
  };

  // Esc key closes gallery
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && galleryOpen) {
        handleCloseGallery();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [galleryOpen]);

  const activeLook = looksData[activeLookIndex];

  // Floor ellipse dimensions
  const floorRX = 0.36 * stageDimensions.w;
  const floorW = 2 * floorRX + 180;
  const floorH = 0.12 * stageDimensions.h;

  // Calculate start scale/translate for gallery entrance based on front model rect
  const stageRect = stageRef.current?.getBoundingClientRect();
  const targetGalleryH = stageDimensions.h * 0.78;
  const targetGalleryW = targetGalleryH * (700 / 1500);

  // Initial delta from stage center
  const initialScale = initialRect ? initialRect.height / targetGalleryH : 0.7;
  const initialY = initialRect && stageRect
    ? (initialRect.bottom - initialRect.height / 2) - (stageRect.bottom - targetGalleryH / 2)
    : 0;
  const initialX = initialRect && stageRect
    ? (initialRect.left + initialRect.width / 2) - (stageRect.left + stageDimensions.w / 2)
    : 0;

  return (
    <div
      ref={containerRef}
      className="relative w-full h-screen min-h-[720px] flex flex-col justify-between overflow-hidden bg-gradient-to-b from-[#f1f1ee] via-[#eaeae6] to-[#e8e8e5] text-[#0a0a0a] pt-7 select-none"
    >
      {/* Top Headline Section */}
      <div className="pt-7 px-6 sm:px-12 z-10 shrink-0">
        <h1 className="font-sans font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tight text-stone-900 leading-[1.1]">
          Try the Look.
        </h1>
        <p className="text-xs sm:text-sm text-stone-500 font-light mt-1 max-w-md">
          Go bonkers, stylers need to go fun. This is part to see the pieces.
        </p>
      </div>

      {/* Main Two-Column Layout */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-[1fr_310px] xl:grid-cols-[1fr_330px] w-full overflow-hidden relative">
        {/* Left Stage Container */}
        <div
          ref={stageRef}
          onPointerEnter={handleStagePointerEnter}
          onPointerLeave={handleStagePointerLeave}
          onTouchStart={handleStageTouchStart}
          onTouchEnd={handleStageTouchEnd}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative w-full h-full overflow-hidden cursor-grab active:cursor-grabbing touch-none flex items-center justify-center"
        >
          {/* Floor Ellipse */}
          <div
            className={`absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none rounded-[50%] border border-black/8 transition-opacity duration-200 ${
              galleryOpen ? 'opacity-0' : 'opacity-100'
            }`}
            style={{
              width: `${floorW}px`,
              height: `${floorH}px`,
              background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.035) 0%, transparent 72%)',
            }}
          />

          {/* Whole Ring Container: Fades to opacity 0 over 200ms when gallery opens, visibility: hidden, pointer-events: none */}
          <div
            className={`absolute inset-0 transition-opacity duration-200 ${
              galleryOpen ? 'opacity-0 pointer-events-none invisible' : 'opacity-100'
            }`}
          >
            {looksData.map((look, idx) => (
              <RingModel
                key={look.id}
                look={look}
                index={idx}
                rot={rot}
                stageW={stageDimensions.w}
                stageH={stageDimensions.h}
                isFront={activeLookIndex === idx}
                onSelect={() => navigateByShortestPath(idx)}
                onOpenGallery={handleOpenGallery}
              />
            ))}
          </div>

          {/* GALLERY VIEW: Rendered directly inside STAGE (centered, 78% height, no overlap with panel) */}
          <AnimatePresence>
            {galleryOpen && (
              <div
                className="absolute inset-0 z-40 flex items-center justify-center cursor-default"
                onClick={handleCloseGallery} // Empty stage click closes gallery
              >
                {/* Close Button top-right of stage */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCloseGallery();
                  }}
                  className="absolute top-5 right-6 z-50 p-2.5 rounded-full bg-white/90 hover:bg-white text-stone-800 border border-stone-300 shadow-md transition-transform hover:scale-105 active:scale-95 cursor-pointer"
                  aria-label="Close Gallery"
                >
                  <X size={18} />
                </button>

                {/* Gallery Title Badge */}
                <div className="absolute top-5 left-8 z-40 pointer-events-none">
                  <span className="text-[10px] uppercase font-bold tracking-[0.25em] text-[#c8553d] block">
                    LOOK {activeLook.code}
                  </span>
                  <span className="font-sans font-bold text-base text-stone-900 tracking-tight">
                    {activeLook.label}
                  </span>
                </div>

                {/* Animated Zoomed Model: Starts from measured rect, animates to stage center with transform only */}
                <motion.div
                  initial={{
                    x: initialX,
                    y: initialY,
                    scale: initialScale,
                    opacity: 1,
                  }}
                  animate={{
                    x: 0,
                    y: 0,
                    scale: 1,
                    opacity: 1,
                  }}
                  exit={{
                    x: initialX,
                    y: initialY,
                    scale: initialScale,
                    opacity: 0,
                  }}
                  transition={{
                    duration: 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  onClick={(e) => e.stopPropagation()} // clicking the model doesn't close
                  style={{
                    height: `${targetGalleryH}px`,
                    width: `${targetGalleryW}px`,
                    transformOrigin: '50% 100%',
                  }}
                  className="relative flex items-center justify-center select-none"
                >
                  {/* Aspect-Ratio 700 / 1500 Wrapper for exact hotspot alignment */}
                  <div className="relative w-full h-full aspect-[700/1500]">
                    {/* Model Image */}
                    <img
                      src={activeLook.image}
                      alt={activeLook.label}
                      className="w-full h-full object-contain object-bottom pointer-events-none drop-shadow-2xl"
                    />

                    {/* Ground shadow */}
                    <div className="absolute -bottom-2 inset-x-8 h-6 bg-black/35 blur-md rounded-full pointer-events-none" />

                    {/* Shoppable Hotspots */}
                    {activeLook.items.map((item, idx) => {
                      const isHovered = highlightItemId === item.id;
                      // Place shoe hotspot slightly above the shoe (item 3 at y: 88%)
                      const hotspotY = item.category === 'shoes' ? Math.min(item.hotspot.y, 88) : item.hotspot.y;

                      return (
                        <div
                          key={item.id}
                          className="absolute z-50 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                          style={{
                            left: `${item.hotspot.x}%`,
                            top: `${hotspotY}%`,
                          }}
                          onMouseEnter={() => setHighlightItemId(item.id)}
                          onMouseLeave={() => setHighlightItemId(null)}
                          onClick={(e) => {
                            e.stopPropagation();
                            setHighlightItemId(item.id);
                          }}
                        >
                          <span className="absolute -inset-2 rounded-full border border-black/40 animate-ping pointer-events-none" />
                          <div
                            className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-bold text-xs transition-all duration-300 shadow-md ${
                              isHovered
                                ? 'bg-[#0a0a0a] text-white scale-125 ring-4 ring-black/20'
                                : 'bg-white/95 text-stone-900 border border-stone-300 hover:scale-110'
                            }`}
                          >
                            {idx + 1}
                          </div>

                          {/* Hover Tooltip */}
                          {isHovered && (
                            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-[#0a0a0a] text-white py-1.5 px-3 rounded-xl shadow-xl whitespace-nowrap z-50 pointer-events-none border border-white/10 text-center">
                              <p className="text-[11px] font-semibold">{item.name}</p>
                              <p className="text-[10px] font-mono text-[#c8553d] font-bold">
                                ${item.price.toFixed(2)}
                              </p>
                              <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-[#0a0a0a]" />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Caption prompt */}
                  <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 flex items-center space-x-1.5 text-[10px] font-mono tracking-[0.2em] text-stone-500 uppercase whitespace-nowrap pointer-events-none">
                    <Sparkles size={11} className="text-[#c8553d]" />
                    <span>TAP A DOT TO SHOP THE PIECE</span>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Right Panel */}
        <div className="w-full h-full z-30 shrink-0 bg-[#faf8f5] shadow-xl lg:shadow-none border-t lg:border-t-0 border-stone-200">
          <LookPanel look={activeLook} highlightItemId={highlightItemId} />
        </div>
      </div>

      {/* Bottom Timeline Scrubber */}
      <div className="px-6 sm:px-12 pb-3 z-10 shrink-0">
        <Timeline
          looks={looksData}
          activeIndex={activeLookIndex}
          onSelect={navigateByShortestPath}
          onPrev={() => target.set(Math.round(target.get()) - 1)}
          onNext={() => target.set(Math.round(target.get()) + 1)}
        />
      </div>
    </div>
  );
};
