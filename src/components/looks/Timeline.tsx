import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Look } from '../../data/looks';

interface TimelineProps {
  looks: Look[];
  activeIndex: number;
  onSelect: (index: number) => void;
  onPrev: () => void;
  onNext: () => void;
}

export const Timeline: React.FC<TimelineProps> = ({
  looks,
  activeIndex,
  onSelect,
  onPrev,
  onNext,
}) => {
  const activeLook = looks[activeIndex];

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between w-full pt-4 pb-2">
      {/* Current label */}
      <div className="flex items-center space-x-3 mb-3 sm:mb-0">
        <span className="font-mono text-xs font-bold text-stone-900">
          {activeLook.code}
        </span>
        <span className="w-1.5 h-1.5 rounded-full bg-stone-300" />
        <span className="font-sans text-xs uppercase tracking-widest text-stone-700 font-semibold truncate max-w-[180px] sm:max-w-none">
          {activeLook.label}
        </span>
      </div>

      {/* Scrubber track with tick marks */}
      <div className="flex items-center space-x-4 w-full sm:w-auto">
        <button
          onClick={onPrev}
          disabled={activeIndex === 0}
          className="p-1.5 rounded-full hover:bg-stone-200 text-stone-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
          aria-label="Previous look"
        >
          <ChevronLeft size={17} />
        </button>

        {/* Numbered tick pills */}
        <div className="flex items-center space-x-2 relative py-2">
          {looks.map((look, idx) => {
            const isActive = activeIndex === idx;
            return (
              <button
                key={look.id}
                onClick={() => onSelect(idx)}
                className={`relative group px-2 py-1 flex flex-col items-center cursor-pointer transition-all ${
                  isActive ? 'scale-110' : 'opacity-60 hover:opacity-100'
                }`}
                aria-label={`Jump to look ${look.code}`}
              >
                <span
                  className={`text-[11px] font-mono transition-colors ${
                    isActive ? 'font-bold text-stone-950' : 'text-stone-500'
                  }`}
                >
                  {look.code}
                </span>
                <span
                  className={`w-3.5 h-[2px] mt-1 transition-all rounded-full ${
                    isActive ? 'bg-stone-900 h-[2.5px]' : 'bg-stone-300 group-hover:bg-stone-500'
                  }`}
                />
              </button>
            );
          })}
        </div>

        <button
          onClick={onNext}
          disabled={activeIndex === looks.length - 1}
          className="p-1.5 rounded-full hover:bg-stone-200 text-stone-700 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
          aria-label="Next look"
        >
          <ChevronRight size={17} />
        </button>
      </div>
    </div>
  );
};
