import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Check, ShoppingBag } from 'lucide-react';
import { Look } from '../../data/looks';
import { useBagStore } from '../../store/bagStore';

interface LookPanelProps {
  look: Look;
  highlightItemId?: string | null;
}

export const LookPanel: React.FC<LookPanelProps> = ({ look, highlightItemId }) => {
  const [addedItems, setAddedItems] = React.useState<Record<string, boolean>>({});
  const [allAdded, setAllAdded] = React.useState(false);

  const addItem = useBagStore((s) => s.addItem);
  const addAll = useBagStore((s) => s.addAll);

  const subtotal = look.items.reduce((sum, item) => sum + item.price, 0);
  const discountedTotal = Math.max(0, subtotal - look.bundleDiscount);

  const handleAddOne = (item: (typeof look.items)[0]) => {
    addItem(item);
    setAddedItems((prev) => ({ ...prev, [item.id]: true }));
    setTimeout(() => {
      setAddedItems((prev) => ({ ...prev, [item.id]: false }));
    }, 1500);
  };

  const handleAddAll = () => {
    addAll(look.items);
    setAllAdded(true);
    setTimeout(() => setAllAdded(false), 1800);
  };

  return (
    <aside className="w-full lg:w-[300px] xl:w-[320px] flex-shrink-0 bg-[#faf8f5]/90 backdrop-blur-md lg:bg-transparent border-t lg:border-t-0 lg:border-l border-stone-300/70 p-6 flex flex-col justify-between z-20">
      <div>
        {/* Panel Header */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-stone-200">
          <span className="text-[11px] font-bold tracking-[0.22em] uppercase text-stone-500">
            In This Look
          </span>
          <span className="text-xs font-mono text-stone-400">
            {look.items.length} PIECES
          </span>
        </div>

        {/* Animated Items Crossfade */}
        <AnimatePresence mode="wait">
          <motion.div
            key={look.id}
            initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -10, filter: 'blur(6px)' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-3.5"
          >
            {look.items.map((item) => {
              const isHighlighted = highlightItemId === item.id;
              const isAdded = addedItems[item.id];

              return (
                <div
                  key={item.id}
                  className={`flex items-center space-x-3.5 p-2 rounded-xl transition-all duration-200 ${
                    isHighlighted
                      ? 'bg-black/[0.05] ring-1 ring-black/10 scale-[1.02]'
                      : 'hover:bg-black/[0.02]'
                  }`}
                >
                  {/* Thumbnail */}
                  <div className="w-13 h-15 rounded-lg overflow-hidden bg-stone-200 flex-shrink-0 border border-stone-300/60 shadow-2xs">
                    <img
                      src={item.thumb}
                      alt={item.name}
                      className={`w-full h-full object-cover object-center transition-transform duration-300 ${
                        isHighlighted ? 'scale-110' : 'scale-100'
                      }`}
                    />
                  </div>

                  {/* Title & Price */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-sans text-xs font-semibold text-stone-900 truncate">
                      {item.name}
                    </h4>
                    <p className="text-[11px] font-mono text-stone-500 mt-0.5">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>

                  {/* Add (+) Button */}
                  <button
                    onClick={() => handleAddOne(item)}
                    className={`w-7 h-7 rounded-full flex items-center justify-center border transition-all cursor-pointer ${
                      isAdded
                        ? 'bg-emerald-600 text-white border-emerald-600 scale-105'
                        : 'border-stone-300 bg-white hover:border-black text-stone-800 hover:scale-105 shadow-2xs'
                    }`}
                    aria-label={`Add ${item.name} to bag`}
                  >
                    {isAdded ? <Check size={13} /> : <Plus size={14} />}
                  </button>
                </div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Complete The Look Summary & Button */}
      <div className="pt-5 mt-6 border-t border-stone-200">
        <div className="flex items-center justify-between text-xs text-stone-500 mb-1">
          <span>Complete the look</span>
          <span className="line-through text-stone-400 font-mono">${subtotal.toFixed(2)}</span>
        </div>

        <div className="flex items-center justify-between text-sm font-bold text-stone-900 mb-4">
          <span className="text-[11px] uppercase tracking-wider text-[#c8553d] font-semibold">
            Bundle savings (-${look.bundleDiscount})
          </span>
          <span className="font-mono text-base">${discountedTotal.toFixed(2)}</span>
        </div>

        <button
          onClick={handleAddAll}
          className={`w-full py-3.5 px-4 rounded-full font-semibold uppercase tracking-wider text-xs flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer shadow-md ${
            allAdded
              ? 'bg-emerald-600 text-white scale-102'
              : 'bg-[#0a0a0a] hover:bg-stone-800 text-white'
          }`}
        >
          {allAdded ? (
            <>
              <Check size={16} />
              <span>Full Look Added!</span>
            </>
          ) : (
            <>
              <ShoppingBag size={14} />
              <span>Add full look to bag</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
};
