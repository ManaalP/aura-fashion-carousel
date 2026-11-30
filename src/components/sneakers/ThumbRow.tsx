import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Sneaker } from '../../data/sneakers';

interface ThumbRowProps {
  sneakers: Sneaker[];
  activeSneakerId: string;
  onSelect: (sneaker: Sneaker) => void;
  onPrev: () => void;
  onNext: () => void;
}

export const ThumbRow: React.FC<ThumbRowProps> = ({
  sneakers,
  activeSneakerId,
  onSelect,
  onPrev,
  onNext,
}) => {
  const currentIndex = sneakers.findIndex((s) => s.id === activeSneakerId);
  const activeSneaker = sneakers[currentIndex] || sneakers[0];

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-3 sm:space-y-0 sm:space-x-6">
      {/* 5 small thumbnail squares */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 max-w-[340px] scrollbar-none">
        {sneakers.slice(0, 5).map((s) => {
          const isActive = s.id === activeSneakerId;
          return (
            <button
              key={s.id}
              onClick={() => onSelect(s)}
              className={`w-12 h-12 rounded-xl p-1 bg-white border transition-all cursor-pointer flex-shrink-0 flex items-center justify-center ${
                isActive
                  ? 'border-stone-900 ring-2 ring-stone-900/30 shadow-xs scale-105'
                  : 'border-stone-300 opacity-60 hover:opacity-100'
              }`}
            >
              <img
                src={s.image}
                alt={s.name}
                className="w-full h-full object-contain mix-blend-multiply"
              />
            </button>
          );
        })}
      </div>

      {/* Navigation arrows & counter */}
      <div className="flex items-center space-x-3">
        <button
          onClick={onPrev}
          disabled={currentIndex === 0}
          className="w-8 h-8 rounded-full border border-stone-300 bg-white flex items-center justify-center text-stone-800 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-stone-100 transition-colors cursor-pointer"
          aria-label="Previous sneaker"
        >
          <ChevronLeft size={16} />
        </button>

        <span className="font-mono text-xs font-bold text-stone-900 tracking-wider">
          {activeSneaker.code}
        </span>

        <button
          onClick={onNext}
          disabled={currentIndex === sneakers.length - 1}
          className="w-8 h-8 rounded-full border border-stone-300 bg-white flex items-center justify-center text-stone-800 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-stone-100 transition-colors cursor-pointer"
          aria-label="Next sneaker"
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};
