import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface BagItem {
  id: string; // unique item id composed of itemId-size
  name: string;
  price: number;
  thumb: string;
  size?: string;
  quantity: number;
}

interface BagStore {
  items: BagItem[];
  isOpen: boolean;
  openBag: () => void;
  closeBag: () => void;
  toggleBag: () => void;
  addItem: (item: { id: string; name: string; price: number; thumb: string }, size?: string) => void;
  addAll: (items: { id: string; name: string; price: number; thumb: string }[], size?: string) => void;
  removeItem: (id: string) => void;
  clearBag: () => void;
  totalCount: () => number;
  subtotal: () => number;
}

export const useBagStore = create<BagStore>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,

      openBag: () => set({ isOpen: true }),
      closeBag: () => set({ isOpen: false }),
      toggleBag: () => set((state) => ({ isOpen: !state.isOpen })),

      addItem: (item, size = 'M / 42') => {
        const uniqueId = `${item.id}-${size}`;
        set((state) => {
          const existing = state.items.find((i) => i.id === uniqueId);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.id === uniqueId ? { ...i, quantity: i.quantity + 1 } : i
              ),
              isOpen: true,
            };
          }
          return {
            items: [
              ...state.items,
              {
                id: uniqueId,
                name: item.name,
                price: item.price,
                thumb: item.thumb,
                size,
                quantity: 1,
              },
            ],
            isOpen: true,
          };
        });
      },

      addAll: (newItems, size = 'M / 42') => {
        newItems.forEach((item) => {
          get().addItem(item, size);
        });
      },

      removeItem: (id) => {
        set((state) => ({
          items: state.items.filter((i) => i.id !== id),
        }));
      },

      clearBag: () => set({ items: [] }),

      totalCount: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },

      subtotal: () => {
        return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      },
    }),
    {
      name: 'try-the-look-bag',
    }
  )
);
