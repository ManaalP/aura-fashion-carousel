import { create } from 'zustand';

export type AppScene = 'looks' | 'sneakers' | 'lumina';

interface UIStore {
  currentScene: AppScene;
  activeLookIndex: number;
  galleryOpen: boolean;
  selectedSneakerId: string;
  hoveredSneakerId: string | null;
  detailSneakerOpen: boolean;
  
  setScene: (scene: AppScene) => void;
  setActiveLookIndex: (index: number) => void;
  setGalleryOpen: (open: boolean) => void;
  setSelectedSneakerId: (id: string) => void;
  setHoveredSneakerId: (id: string | null) => void;
  setDetailSneakerOpen: (open: boolean) => void;
}

export const useUIStore = create<UIStore>((set) => ({
  currentScene: 'looks',
  activeLookIndex: 0,
  galleryOpen: false,
  selectedSneakerId: 'snk-1',
  hoveredSneakerId: null,
  detailSneakerOpen: false,

  setScene: (scene) => set({ currentScene: scene, galleryOpen: false, detailSneakerOpen: false }),
  setActiveLookIndex: (index) => set({ activeLookIndex: index }),
  setGalleryOpen: (open) => set({ galleryOpen: open }),
  setSelectedSneakerId: (id) => set({ selectedSneakerId: id }),
  setHoveredSneakerId: (id) => set({ hoveredSneakerId: id }),
  setDetailSneakerOpen: (open) => set({ detailSneakerOpen: open }),
}));
