<div align="center">

# ✦ AURA ATELIER // MOTION LAB ✦
### Ultra-Fluid 3D Fashion Carousel, Interactive Lookbook & Sneaker Showcase

[![React](https://img.shields.io/badge/React-18.3-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-12.0-FF0055?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Zustand](https://img.shields.io/badge/State-Zustand-443E38?style=for-the-badge)](https://zustand-demo.pmnd.rs/)

[✨ Live Interactive Demo](https://manaalp.github.io/aura-fashion-carousel/) • [📦 Explore Codebase](#-architecture--file-structure) • [⚡ Motion Physics](#-depth-of-field-3d-elliptical-math)

</div>

---

## 🌟 Overview & Key Concepts

**AURA ATELIER** is a high-performance fashion-commerce interaction prototype engineered with **React 18**, **Framer Motion**, and **Tailwind CSS v4**. It features an editorial 3D model coverflow with depth-of-field optics, single-look zoom with shoppable hotspots, a 3D sneaker orbit showcase, and a dark cinematic hero slider.

Designed to deliver smooth 60fps performance without frame drops, memory leaks, or dynamic filter thrashing.

---

## ✨ Features & Scene Breakdown

### 1. Scene 1: "Try the Look." (Continuous 3D Model Carousel)
- **Circular 3D Elliptical Orbit**: 8 uniform-height, transparent-background full-body fashion model cutouts arranged on an elliptical platform.
- **Pure Depth-of-Field Falloff**: Models closest to the camera appear sharp, full-scale, and opaque, while rear models smoothly shrink, desaturate, and blur.
- **Zero-Stutter Performance Architecture**: Eliminates runtime per-frame `filter: blur()` computation by stacking a sharp image layer with a static blurred/desaturated counterpart and animating only `opacity` via GPU compositor layers.
- **Unbounded Endless Looping**: Seamless rotational physics supporting infinite drag, native wheel scrolling, key bindings (`←` / `→`), and scrubber ticks without angle-wrap seams.
- **Smart Auto-Rotation**: Advances one model slot every 3 seconds with auto-pausing on stage hover, touch engagement, or document tab blur.
- **Dynamic "In This Look" Sidebar**: Outfit breakdown featuring garment thumbnails, live pricing, bundle savings, and a one-click *"Add full look to bag"* action.

### 2. Scene 1b: Gallery Detail View with Shoppable Hotspots
- **Rect-Guided Zoom**: Seamlessly scales from the front model's exact bounding box into an expanded 78% stage viewport.
- **Interactive Numbered Garment Pins**: Hotspot markers (`1`, `2`, `3`) anchored to proportional outfit coordinates that highlight sidebar items on hover.
- **Stage Isolation**: The background carousel smoothly fades to `opacity: 0` (`visibility: hidden`) during gallery interaction to avoid visual duplication.

### 3. Scene 2: 3D Sneaker Orbit & Blur-Dissolve Detail
- **Floating Sneaker Orbit**: 7 footwear silhouettes suspended in an interactive orbit with idle floating oscillation and mouse parallax depth.
- **Blur-Dissolve Product Detail**: Split-screen view featuring motion-blurred transitions across profiles and titles, a 5-thumbnail navigation strip, and interactive EU size selection (`40`–`46`).

### 4. Scene 3: Dark Cinematic "Lumina Slider"
- **Futuristic Optical Eyewear**: Dramatic studio lighting featuring sweeping neon-orange horizon streaks, serif typography, and smooth editorial transitions.

### 5. Universal Shopping Bag & Persistence
- Built with **Zustand** and persisted in `localStorage`.
- Real-time subtotal tracking, free-shipping tier progress, quantity increments, and slide-in drawer accessibility.

---

## 📐 Depth-of-Field 3D Elliptical Math

The circular carousel models are governed by a single continuous `MotionValue` `rot`:

```ts
// Shortest signed distance in [-N/2, N/2]
const d = ((((index - rot + N / 2) % N) + N) % N) - N / 2;

// Polar coordinate mapping
const theta = (d / N) * 2 * Math.PI;
const depth = (Math.cos(theta) + 1) / 2; // 1 at front, 0 at back

// Coordinate & Depth Transforms
const x = Math.sin(theta) * 0.36 * stageWidth;
const y = -(1 - depth) * 0.12 * stageHeight;
const scale = 0.52 + 0.48 * Math.pow(depth, 1.2);

// Dual-layer crossfade (GPU opacity only, zero dynamic blur thrashing)
const sharpOpacity = Math.pow(depth, 1.5);
const blurOpacity = Math.max(0, 1 - Math.pow(depth, 1.5));
const zIndex = Math.round(depth * 100);
```

---

## 🛠️ Tech Stack & Dependencies

| Tool | Purpose |
| :--- | :--- |
| **React 18** | High-performance component architecture |
| **TypeScript** | Type-safe state, data models, and prop boundaries |
| **Vite 5** | Lightning-fast HMR and optimized production bundles |
| **Tailwind CSS v4** | Next-generation zero-config CSS framework via `@tailwindcss/vite` |
| **Framer Motion 12** | Declarative springs, gestures, and physics-driven MotionValues |
| **Zustand** | Lightweight, performant state management with `persist` middleware |
| **Lucide React** | Clean, accessible SVG iconography |

---

## 🚀 Quickstart & Local Development

```bash
# Clone the repository
git clone https://github.com/ManaalP/aura-fashion-carousel.git

# Enter project directory
cd aura-fashion-carousel

# Install dependencies
npm install

# Start local development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build
npm run preview
```

---

## 📁 Architecture & File Structure

```
src/
├── components/
│   ├── CircularCarousel.tsx    # Core 3D circular carousel & gesture controller
│   ├── SceneSwitcher.tsx       # Top-level scene navigation (Looks | Sneakers | Lumina)
│   ├── BagDrawer.tsx           # Slide-out shopping cart drawer
│   ├── looks/
│   │   ├── LookPanel.tsx       # "In This Look" bundle & pricing panel
│   │   ├── Timeline.tsx        # Numbered scrubber & navigation ticks
│   │   └── Gallery.tsx         # Shoppable garment hotspots view
│   ├── sneakers/
│   │   ├── SneakerCloud.tsx    # 3D floating sneaker orbit
│   │   ├── SneakerDetail.tsx   # Motion-blur dissolve product modal
│   │   ├── SizeGrid.tsx        # Interactive shoe size selector
│   │   └── ThumbRow.tsx        # Footwear thumbnail switcher
│   └── hero/
│       └── LuminaSlider.tsx    # Dark cinematic sunglasses editorial
├── data/
│   ├── looks.ts                # Model lookbook outfits, prices & hotspot points
│   └── sneakers.ts             # Footwear catalog & 3D pose coordinates
├── hooks/
│   ├── useMouseParallax.ts     # Mouse depth coordinate calculation
│   └── useRingMath.ts          # Elliptical geometry utilities
├── store/
│   ├── bagStore.ts             # Persistent shopping cart state
│   └── uiStore.ts              # Active scenes, looks & UI flags
├── App.tsx                     # Top-level application layout
└── main.tsx                    # React DOM entrypoint
```

---

## 📄 License & Attribution

- Built for portfolio and prototype showcase purposes.
- Model and product photographs are sourced from [Unsplash](https://unsplash.com) & [Pexels](https://www.pexels.com) under royalty-free editorial licenses. See [CREDITS.md](CREDITS.md) for full photographer credits.
