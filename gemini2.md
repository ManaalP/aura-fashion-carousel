# End-to-End Prompt: "Try the Look" Model Lineup + Sneaker Showcase (React + Vite)

> Paste everything below the line into your AI coding tool (Gemini CLI, Claude Code, Cursor, etc.).
> It recreates the animation from your screencast: a blurred depth-of-field model lineup, a "gallery" zoom with shoppable hotspots, a floating sneaker cloud, and a blur-dissolve product detail view.

---

## ROLE

You are a senior front-end engineer and motion designer. Build a polished, production-quality, single-page React + Vite + TypeScript app that recreates the interaction and animation style described below. Work autonomously end to end: scaffold, build, run `npm run build`, fix errors, and give me a short summary at the end. Do not ask me questions; make sensible assumptions and list them.

## WHAT I AM BUILDING

A minimal, editorial fashion-commerce experience on a very light studio background (`#f2f2f0` to `#e9e9e7` soft vertical gradient) with black text. Two connected scenes plus an optional third:

1. **Scene 1: "Try the Look." (model lineup carousel)**
2. **Scene 1b: "Gallery" (single model zoom with shoppable hotspot dots)**
3. **Scene 2: Sneaker showcase (floating cloud, then product detail)**
4. **Optional Scene 3: dark cinematic hero slider** (see the end)

A top-level scene switcher (small text tabs: "Looks", "Sneakers") sits at the top right so I can move between scenes.

---

## TECH STACK

- React 18, Vite, TypeScript
- Tailwind CSS (v4 with `@tailwindcss/vite`)
- **Framer Motion** for all animation (`motion`, `AnimatePresence`, `useMotionValue`, `useTransform`, `useSpring`, shared `layoutId`)
- Zustand for bag state (items, add, add-all, subtotal)
- Fonts: a neo-grotesk for UI and headlines (Inter Tight or Archivo, weight 500-800, tight tracking), and a serif for the optional hero (Cormorant Garamond)

```bash
npm create vite@latest try-the-look -- --template react-ts
cd try-the-look
npm i framer-motion zustand lucide-react
npm i -D tailwindcss @tailwindcss/vite
```

---

## SCENE 1: "Try the Look." (MODEL LINEUP)

### Layout (desktop, 16:10 viewport)
- Top-left: huge headline **"Try the Look."** (about 28px, weight 500, tight tracking) with a small grey subline: "Go bonkers, stylers need to go fun. This is part to see the pieces." (placeholder copy is fine).
- Center stage: a horizontal row of **5 to 7 full-body, front-facing, transparent-background model cutouts**, standing side by side, all roughly the same height (about 60vh), with a soft elliptical ground shadow under each.
- Right: a fixed-width panel (about 280px) with a thin left border: title **"In the Look"** (small caps label), a list of 3 items (thumbnail, name, price, small x or arrow), a divider, "Complete the look" subtotal row (price right-aligned), and a full-width black button **"Add all to bag"**.
- Bottom-left: a timeline scrubber: a back arrow, a thin horizontal line with tick marks (one per look), a moving black progress indicator, and a small label like `01  Gallery Opening`. Prev/next arrows at the right end of the scrubber.
- A small circular outlined button labelled "VIEW" floats over the centered (active) model's torso area.

### The signature motion (get this exactly right)
The lineup is a **depth-of-field coverflow**:
- The model nearest the center is the **active** one: scale 1, opacity 1, blur 0.
- Models further from the center progressively get: scale `1 - 0.06 * d`, opacity `1 - 0.22 * d`, `filter: blur(${1.5 * d}px)` and `saturate(${1 - 0.15*d})`, where `d` is the absolute distance from center in slots (fractional while dragging, so it is continuous).
- The outermost visible models on each edge are very blurred and faded (ghosting) so they look like they dissolve into the background. Add a faint **motion-trail ghost**: while the row is moving, render a duplicate of each model behind it, offset by `velocity * -0.04` px on X at 25% opacity with extra blur.
- The row translates horizontally with a spring (`stiffness: 140, damping: 22, mass: 0.9`). Wheel scroll (horizontal or vertical), drag/swipe, arrow buttons and Left/Right keys all move it. It snaps to the nearest model on release with a small overshoot.
- The "In the Look" panel **cross-fades its items** (opacity + 8px Y slide + 6px blur-to-clear, 350ms, `cubic-bezier(0.22, 1, 0.36, 1)`) whenever the active model changes, because each model wears a different outfit (hoodie, tee, shoes, etc.).
- The scrubber progress indicator follows the active index with the same spring; ticks scale up slightly near the indicator.
- On first load: models fade/blur in from `blur(20px), opacity 0, y: 24` staggered by 70ms from the center outward, then the headline and panel fade in.

### Click interaction: open the "Gallery"
Clicking the active model (or the VIEW button) transitions to **Gallery view**:
- Use a shared `layoutId` on the model image so it smoothly scales up and settles at the center of the screen (about 80vh tall) while all other models blur out and fade (400ms).
- The headline "Try the Look." swaps to a tiny label "Gallery Opening" at top-left; the scrubber and the lineup fade out; a small close "x" appears at the top right of the stage.
- On the model, show **3 to 4 hotspot dots** (small 14px white circles with a black 1px border and a pulsing ring) positioned over the garments (jacket/top, pants, shoes) using percentage coordinates defined in the data file.
- Hovering/tapping a dot: the dot expands to a 28px ring, the matching row in the right panel highlights (background `#00000008`, thumbnail scales 1.05), and a tiny tooltip shows item name and price.
- Below the model, tiny caption: "TAP A DOT TO SHOP THE PIECE" (10px, tracking 0.2em, grey).
- Right panel stays visible and lists only the items on this model. Clicking a panel row's "+" adds that item to the bag with a quick scale-bounce on the bag count.
- Close (x, Esc, or clicking empty space) reverses the shared-layout animation back into the lineup.

---

## SCENE 2: SNEAKER SHOWCASE

### 2a. Floating cloud (list view)
- Light background, big bold black headline at left-middle in uppercase grotesk (about 64-80px, weight 800, tight leading), e.g. **"LUKA 5"** or **"AIR JORDAN 12 RETRO"**, with the price (`$149.00`) below in small text and a tiny underlined "View details →" link.
- 6 to 8 **sneaker cutouts** float across the stage in a loose diagonal/orbit composition with different sizes (hero shoe big, others smaller), different rotations (-25deg to 20deg), and soft drop shadows below each (blurred ellipse, 20% opacity).
- Each shoe has an **idle float** (Y oscillation of 6-10px, 4-6s, eased, phase-offset per shoe) and **mouse parallax** (each shoe moves `mouseX * depth * 20px`, depth between 0.3 and 1.2, via `useSpring`).
- Hovering a shoe: it scales to 1.08, the others dim to 55% opacity and blur 1.5px, and the **headline text changes** to that shoe's name with a blur-swap (old text blurs out and fades in 180ms, new text blurs in from `blur(10px)` with letter-spacing settling, 300ms).
- Bottom-right: a **size grid** (2 rows x 4 columns of small bordered cells: 38, 39, 40, 41, 42, 43, 44, 45). Selecting a size marks the cell black/white-text.
- Bottom-center: a thin horizontal **slider track** (like a scrubber with a handle) that scrolls/cycles the featured shoe; dragging it rotates which shoe is the hero (the hero becomes large and moves to the focal position while others reflow with a spring).
- Top-left: back arrow to scene switch; top-right: a small "Cart (n)" text link.

### 2b. Product detail view
Clicking a shoe animates it (shared `layoutId`) to the **left-center** at about 45vw wide, and:
- The title (uppercase, about 28px, weight 800) appears to the right with a **heavy blur-dissolve** (`blur(24px) -> 0`, opacity 0 -> 1, 500ms). On leaving, it blurs out the same way.
- Price, "Select a size" label, a size grid (2 rows x 3 or 4 columns), and a wide grey disabled button **"Select a size"**.
- When a size is chosen the button animates from grey (`#9a9a9a`) to black (`#0a0a0a`) and its label cross-fades to **"Add to bag"**. Clicking it adds to the bag, shows a tiny check micro-animation, and the shoe does a quick hop (Y -12px then spring back).
- Bottom-left: a row of **5 small thumbnails** (48px squares with a 1px border, active one has a thicker border) to switch between sneakers; switching triggers the blur-dissolve on the shoe and title (outgoing blur out 220ms, incoming blur in 380ms) while the soft ground shadow re-scales.
- Next to the thumbnails: arrows and a counter `01 / 07`.
- A small outline link "View full details →" under the price.
- Esc or the back arrow reverses the shared-layout transition back to the floating cloud.

---

## OPTIONAL SCENE 3: DARK CINEMATIC HERO ("Lumina Slider")

A full-bleed dark hero: moody studio portrait of a model with sunglasses, a horizontal **orange light-streak** that sweeps across the frame while slides change, serif headline "Lumina Slider" in the bottom-left, a tiny subline, and a "Shop now" text link with an underline that draws in. Slide change: the image does a horizontal motion-blur wipe (a `blur(0 -> 18px -> 0)` plus `x` translate and a bright gradient streak passing over it, 700ms). Build it as a small separate component, three slides, autoplay 6s, pause on hover. Skip this if time is short.

---

## ASSETS

### Models (transparent full-body cutouts)
I need 7 front-facing, full-body, neutral-pose fashion model photos on transparent backgrounds with varied streetwear outfits (green sweater + brown pants, white tee + baggy jeans, black jacket + wide jeans, grey sweater + jeans, etc.), same camera height and scale.

Do this in the following order of preference:
1. If I have placed PNGs in `public/models/` (`look-01.png` ...), use them.
2. Otherwise download royalty-free full-body fashion photos on plain backgrounds (Pexels or Unsplash website, no API key), save to `public/models-raw/`, and run a **background-removal script** to produce transparent PNGs in `public/models/`:
   ```bash
   pip install rembg onnxruntime pillow
   python scripts/cutout.py
   ```
   with `scripts/cutout.py`:
   ```python
   from rembg import remove
   from PIL import Image
   import pathlib
   src, dst = pathlib.Path("public/models-raw"), pathlib.Path("public/models")
   dst.mkdir(parents=True, exist_ok=True)
   for f in sorted(src.glob("*.*")):
       out = remove(Image.open(f))
       bbox = out.getbbox()
       if bbox: out = out.crop(bbox)           # tight crop so heights align
       out.save(dst / f"{f.stem}.png")
   ```
   Also normalise: scale every cutout to the same height in CSS (`h-[60vh] w-auto object-contain object-bottom`).
3. As a last-resort fallback, generate clearly-labelled placeholder silhouettes (SVG) so the app still runs.

**AI-generation prompt (if I generate the models myself):** "Full-body fashion photo, model standing front-facing, relaxed arms, neutral expression, oversized streetwear outfit [describe], pure white seamless studio background, soft even lighting, 85mm, sharp focus, head to shoes fully visible, no shadows on floor."

### Sneakers (transparent or white-background PNG/JPG)
7 sneaker product shots. Prefer transparent PNGs in `public/sneakers/`. If the images have a plain **white background**, make it disappear on the light stage with `mix-blend-mode: multiply` instead of cutting them out. Free no-key sources for product-style images: the DummyJSON API (`https://dummyjson.com/products/category/mens-shoes`) at build time, or images I place manually.

### Credits
Keep image attributions in `CREDITS.md` and a small footer text.

---

## DATA MODEL (`src/data/looks.ts` and `src/data/sneakers.ts`)

```ts
export type LookItem = {
  id: string; name: string; price: number; thumb: string;
  hotspot: { x: number; y: number };   // percent within the model image
};
export type Look = {
  id: string; label: string;           // e.g. "Gallery Opening"
  image: string;                       // transparent PNG
  items: LookItem[];
};

export type Sneaker = {
  id: string; name: string; price: number;
  image: string; images: string[];
  sizes: { label: string; inStock: boolean }[];
  pose: { x: number; y: number; rot: number; scale: number; depth: number }; // cloud layout
};
```

Seed at least 7 looks (3 items each) and 7 sneakers.

---

## MOTION SYSTEM (use these tokens everywhere)

- Easing out: `cubic-bezier(0.22, 1, 0.36, 1)`
- Easing in-out: `cubic-bezier(0.65, 0, 0.35, 1)`
- Springs: `{ type: "spring", stiffness: 140, damping: 22, mass: 0.9 }` for carousels; `{ stiffness: 260, damping: 28 }` for UI pops
- Durations: micro 180ms, standard 350ms, scene change 500-700ms
- Blur is the hero effect: transitions go `opacity + filter: blur()` rather than plain fades. Use `will-change: transform, filter` on animated layers and avoid blurring more than about 8 elements at once for performance.
- Respect `prefers-reduced-motion`: replace blur/spring transitions with 150ms fades, disable parallax and idle floating.

---

## STATE

Zustand store `useBag`: `items`, `add(item, size?)`, `addAll(items)`, `remove(id)`, `subtotal()`. Show the bag count in the nav and animate it with a small bounce when it changes. App-level state (`scene`, `activeLookIndex`, `galleryOpen`, `selectedSneakerId`, `hoveredSneakerId`) in a second small store or `useReducer`.

---

## FILE STRUCTURE

```
src/
  App.tsx
  main.tsx
  index.css
  store/ bag.ts  ui.ts
  data/  looks.ts  sneakers.ts
  components/
    SceneSwitcher.tsx
    looks/ LookLineup.tsx  LookModel.tsx  LookPanel.tsx  Timeline.tsx  Gallery.tsx  Hotspot.tsx
    sneakers/ SneakerCloud.tsx  SneakerFloat.tsx  SneakerDetail.tsx  SizeGrid.tsx  ThumbRow.tsx
    hero/ LuminaSlider.tsx
    ui/ BlurText.tsx  IconButton.tsx
  hooks/ useMouseParallax.ts  useReducedMotion.ts  useKeyNav.ts
public/ models/  sneakers/
scripts/ cutout.py
CREDITS.md
```

Build `BlurText` as a reusable component: it takes `text` and animates each word from `blur(12px), y: 8, opacity: 0` to clear with a 30ms stagger.

---

## ACCEPTANCE CRITERIA

- [ ] Lineup shows 5+ models with continuous blur/scale/opacity falloff from center, including while dragging
- [ ] Wheel, drag, arrows and Left/Right keys all navigate; snaps to center with a spring; timeline indicator follows
- [ ] "In the Look" panel items cross-fade per active model; "Add all to bag" adds every item and updates the subtotal
- [ ] Clicking the active model opens Gallery via a shared-layout zoom; hotspot dots highlight panel rows; Esc or x reverses the transition
- [ ] Sneaker cloud has idle float and mouse parallax; hover swaps the headline with a blur-swap and dims the other shoes
- [ ] Clicking a shoe opens the detail view with a blur-dissolve title; the button turns from grey "Select a size" to black "Add to bag" only after a size is chosen
- [ ] Thumbnail switching animates shoe and title with blur out/in; the counter and arrows work
- [ ] Runs at 60fps on a mid-range laptop at 1440x900; responsive down to 390px wide (lineup shows 3 models, panel becomes a bottom sheet, size grid wraps)
- [ ] No console errors; `npm run build` passes with no TypeScript errors
- [ ] `prefers-reduced-motion` honored

---

## BUILD ORDER

1. Scaffold, Tailwind, fonts, design tokens, scene switcher
2. Data files, bag store, placeholder assets, `cutout.py`
3. Lineup carousel with the depth-of-field falloff, then the timeline and panel cross-fade
4. Gallery zoom with `layoutId` and hotspots
5. Sneaker cloud (float, parallax, hover text swap, size grid, slider track)
6. Sneaker detail view, blur-dissolve, thumbnails, add-to-bag logic
7. Optional Lumina hero
8. Mobile layout, reduced motion, performance pass (limit blur layers), `npm run build`

Finish by running the dev server, then print: the run command, any assumptions, and which assets are placeholders I should replace.