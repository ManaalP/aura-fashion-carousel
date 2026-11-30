import React from 'react';
import { ShoppingBag } from 'lucide-react';
import { useUIStore, AppScene } from '../store/uiStore';
import { useBagStore } from '../store/bagStore';
import { motion } from 'framer-motion';

export const SceneSwitcher: React.FC = () => {
  const { currentScene, setScene } = useUIStore();
  const totalBagCount = useBagStore((s) => s.totalCount());
  const toggleBag = useBagStore((s) => s.toggleBag);

  const tabs: { label: string; scene: AppScene }[] = [
    { label: 'Looks', scene: 'looks' },
    { label: 'Sneakers', scene: 'sneakers' },
    { label: 'Lumina', scene: 'lumina' },
  ];

  const isDark = currentScene === 'lumina';

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-40 px-6 py-4 flex items-center justify-between transition-colors duration-500 ${
        isDark ? 'text-white' : 'text-[#0a0a0a]'
      }`}
    >
      {/* Brand logo / home switch */}
      <div className="flex items-center space-x-3">
        <button
          onClick={() => setScene('looks')}
          className="text-left cursor-pointer group"
        >
          <span className="font-sans font-extrabold tracking-tight text-lg uppercase block leading-none">
            ATELIER // LAB
          </span>
          <span className={`text-[9px] uppercase tracking-[0.28em] font-medium transition-colors ${
            isDark ? 'text-stone-400' : 'text-stone-500'
          }`}>
            Motion Prototype
          </span>
        </button>
      </div>

      {/* Center scene tabs */}
      <div
        className={`flex items-center p-1 rounded-full border backdrop-blur-md transition-all ${
          isDark
            ? 'bg-stone-900/80 border-stone-800 text-stone-300'
            : 'bg-[#fafafa]/80 border-stone-300/80 text-stone-600 shadow-2xs'
        }`}
      >
        {tabs.map((tab) => {
          const isActive = currentScene === tab.scene;
          return (
            <button
              key={tab.scene}
              onClick={() => setScene(tab.scene)}
              className={`relative px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer ${
                isActive
                  ? isDark
                    ? 'text-white'
                    : 'text-white'
                  : isDark
                  ? 'hover:text-white'
                  : 'hover:text-black'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="active-scene-pill"
                  className={`absolute inset-0 rounded-full ${
                    isDark ? 'bg-stone-800' : 'bg-[#0a0a0a]'
                  }`}
                  transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Right bag button */}
      <div className="flex items-center space-x-4">
        <button
          onClick={toggleBag}
          className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-full border transition-all cursor-pointer ${
            isDark
              ? 'border-stone-800 bg-stone-900/80 hover:bg-stone-800 text-white'
              : 'border-stone-300/80 bg-white/80 hover:bg-white text-stone-900 shadow-2xs'
          }`}
          aria-label="Open Shopping Bag"
        >
          <ShoppingBag size={15} />
          <span className="text-xs font-semibold tracking-wider uppercase">Bag</span>
          {totalBagCount > 0 && (
            <motion.span
              key={totalBagCount}
              initial={{ scale: 0.6 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              className={`w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold text-white ${
                isDark ? 'bg-[#c8553d]' : 'bg-[#0a0a0a]'
              }`}
            >
              {totalBagCount}
            </motion.span>
          )}
        </button>
      </div>
    </nav>
  );
};
