# End-to-End Prompt: Circular 3D Model Carousel ("Try the Look.") with Transparent Cutouts

> Paste everything below the line into your AI coding tool (Gemini CLI, Claude Code, Cursor, etc.).
> It fixes the problems in the current build: the images were rectangular photos with backgrounds, in mixed sizes, laid out as a flat row. This version uses **uniform-height transparent-background full-body models standing on one floor line, arranged on a circular (elliptical) ring that rotates in 3D depth.**

---

## ROLE

You are a senior front-end engineer and motion designer. Build a React + Vite + TypeScript page that recreates a "Try the Look." fashion carousel. Work autonomously: scaffold, build the image pipeline, build the carousel, run `npm run build`, fix errors, then summarize. Do not ask me questions; state assumptions at the end.

## WHAT WAS WRONG BEFORE (do not repeat)

1. Images were **rectangular photo cards with backgrounds** (teal neon, street, office). Models must instead be **cutouts on transparent PNG**, so they stand directly on the page's studio background.
2. Image sizes and framings were inconsistent. Every model must be **full body, head to shoes, the same rendered height, feet on the same floor line**.
3. The layout was a flat row with overlap. It must be a **circular carousel**: models sit on an ellipse around a center point; the one at the front is largest and sharp, the ones behind are smaller, higher on screen, blurred and faded.

---

## TECH STACK

- React 18 + Vite + TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite`)
- Framer Motion (`motion`, `useMotionValue`, `useSpring`, `useTransform`, `animate`)
- Zustand (small UI + bag store)

```bash
npm create vite@latest circular-look -- --template react-ts
cd circular-look
npm i framer-motion zustand lucide-react
npm i -D tailwindcss @tailwindcss/vite
```

---

## VISUAL DESIGN

- Background: very light studio gradient, `#f1f1ee` to `#e8e8e5` (top to bottom), with a subtle floor: a soft radial ellipse of slightly darker tone under the ring, as if models stand on a round platform.
- Top-left: headline **"Try the Look."** (about 28px, weight 600, tight tracking, black) and a tiny grey subline.
- Center-bottom: a thin ellipse outline (1px, 8% black) showing the ring's footprint, optional but nice.
- Over the front model: a small circular outlined **VIEW** button (56px) that appears only for the front model.
- Right side (desktop): "In the Look" panel with the front model's outfit items and an "Add all to bag" black button.
- Bottom-left: a timeline scrubber with ticks (one per model), arrows, and a label like `03 / 08  Gallery Opening`.
- Fonts: Inter Tight (UI and headline).

---

## THE CIRCULAR CAROUSEL (core requirement)

Think of N models (use N = 8) standing evenly around a circle on the floor, viewed from the front and slightly above.

### Math

Maintain one motion value `rot` (a float in "slots", where 1 slot = one model step). Model `i` has an angle:

```
theta_i = ((i - rot) / N) * 2 * PI          // 0 means directly at the front
```

For each model derive (all continuous, updated every frame via `useTransform`):

```
depth   = (cos(theta) + 1) / 2              // 1 at front, 0 at back
x       = sin(theta) * RX                   // RX ~ 34vw on desktop, 38vw on mobile
y       = -(1 - depth) * RY                 // RY ~ 7vh : back models sit higher (looks like seen from above)
scale   = 0.5 + 0.5 * depth                 // 1.0 front, 0.5 back
blur    = (1 - depth) * 7                   // px, 0 front, 7px back
opacity = 0.25 + 0.75 * depth^0.8           // back models dim but stay visible
zIndex  = round(depth * 100)                // front model draws on top
saturate= 0.55 + 0.45 * depth
```

- Apply with `transform: translate3d(x, y, 0) scale(scale)` and `filter: blur(blur) saturate(saturate)`; anchor every model by its **bottom center** (`transform-origin: 50% 100%`) so all feet follow the ring's floor line.
- A soft elliptical contact shadow under each model scales with `scale` and fades with `opacity`.
- The ring is horizontally centered; the front model sits at center (x = 0). Models on the left and right swing outward and move behind, exactly like a rotating carousel viewed from the front.
- Optional subtle 3D tilt: `rotateY(theta * 6deg)` on each model.
- Render order must be by `zIndex` so the front model never gets covered.

### Interaction

- **Drag / swipe** horizontally: `rot` changes by `dx / (viewportWidth / 5)` slots. On release, apply inertia from the drag velocity, then **snap** to the nearest integer using a spring (`stiffness: 120, damping: 20, mass: 0.9`).
- **Mouse wheel / trackpad**: horizontal or vertical delta rotates, debounced snap after 120ms idle.
- **Arrows, Left/Right keys, scrubber ticks**: animate `rot` to the target slot (shortest path around the ring).
- **Click a side model**: rotate it to the front.
- **Click the front model or VIEW**: open the Gallery view (below).
- **Idle autoplay**: after 4s without interaction, drift the ring very slowly (`rot += 0.0025` per frame) and pause on hover or touch. Disable under `prefers-reduced-motion`.
- The "In the Look" panel and the label update when the front index (`round(rot) mod N`) changes, with a cross-fade (opacity + 8px Y + 6px blur, 350ms, `cubic-bezier(0.22, 1, 0.36, 1)`).
- Scrubber progress follows `rot` continuously (wrap-around aware).

### Entrance animation

On load, the ring "spins in": `rot` animates from `-1.5` to `0` over 1.4s with `cubic-bezier(0.22, 1, 0.36, 1)` while all models fade in from `opacity 0, blur 16px`, then headline and panel fade in.

### Gallery view

Clicking the front model: it scales up to about 80vh tall using a shared `layoutId`, centered, while the other models blur out and fade (400ms). The headline changes to "Gallery Opening". Show 3-4 hotspot dots over the garments (percentage coordinates from the data file); hover or tap highlights the matching item in the right panel and shows a small price tooltip. Close with Esc, an x button, or clicking empty space, reversing the animation back into the ring.

---

## ASSETS: UNIFORM TRANSPARENT FULL-BODY MODELS (critical)

I need **8 different people** (mixed genders and styles) in **different outfits**, each as a **transparent PNG, full body, same rendered height, feet at the bottom edge of the image**. Do this in order:

### Step 1. Source the raw photos (pick one route)

**Route A: AI-generated (most consistent, recommended).** Generate 8 images with the same prompt template (change only the bracketed part). Keep the same camera framing so heights match:

> Full-length fashion photograph of [a young woman with a short bob, wearing an oversized beige trench coat, white tee, wide-leg jeans and white sneakers]. Standing straight, facing the camera, arms relaxed at sides, neutral expression. Entire body visible from head to shoes with a little empty space above the head and below the feet. Pure flat white seamless studio background, soft even lighting, no props, no floor texture, no cast shadow, 85mm lens, sharp focus, portrait orientation 2:3.

Suggested 8 looks: (1) woman, trench coat + wide jeans, (2) man, olive sweater + brown trousers, (3) woman, yellow jumpsuit, (4) man, navy blazer + beige chinos, (5) woman, black stripe-print wide pants + fitted top, (6) man, light-blue denim jacket + white tee + grey jeans, (7) woman, tailored charcoal suit, (8) man, black bomber + baggy jeans + sneakers.

**Route B: Free stock photos, no API key.** Search Pexels or Unsplash in the browser for "full body fashion model standing white background" / "studio full length fashion", download 8 portrait photos, **reject any where feet or head are cropped**, and save them to `public/models-raw/`. Keep credits in `CREDITS.md`.

### Step 2. Cut out and normalize (script)

Create `scripts/prepare_models.py`. It must: remove the background, tight-crop, verify it is full-body, scale every model to the **exact same height**, and place all of them on an identical transparent canvas with the **feet on the bottom edge** and centered horizontally.

```python
# pip install rembg onnxruntime pillow
from rembg import remove
from PIL import Image
import pathlib, sys

SRC = pathlib.Path("public/models-raw")
DST = pathlib.Path("public/models")
CANVAS_W, CANVAS_H = 700, 1500        # identical for every model
MODEL_H = 1440                        # every model rendered at this height
DST.mkdir(parents=True, exist_ok=True)

for f in sorted(SRC.glob("*.*")):
    img = Image.open(f).convert("RGBA")
    cut = remove(img)                 # transparent background
    bbox = cut.getbbox()
    if not bbox:
        print(f"SKIP {f.name}: nothing detected"); continue
    cut = cut.crop(bbox)
    w, h = cut.size
    ratio = h / w
    if ratio < 2.0:                   # a full-length standing person is usually taller than 2x its width
        print(f"WARN {f.name}: aspect {ratio:.2f}, may be cropped or not full-body")
    scale = MODEL_H / h
    cut = cut.resize((max(1, round(w * scale)), MODEL_H), Image.LANCZOS)
    if cut.width > CANVAS_W:          # very wide pose: shrink to fit canvas width, keep feet at bottom
        s = CANVAS_W / cut.width
        cut = cut.resize((CANVAS_W, round(cut.height * s)), Image.LANCZOS)
    canvas = Image.new("RGBA", (CANVAS_W, CANVAS_H), (0, 0, 0, 0))
    x = (CANVAS_W - cut.width) // 2
    y = CANVAS_H - cut.height - 20    # 20px bottom margin = shared floor line
    canvas.paste(cut, (x, y), cut)
    canvas.save(DST / f"{f.stem}.png", optimize=True)
    print(f"OK   {f.name} -> {cut.size}")
```

Then also generate `.webp` copies (quality 85) for production and use `<img width height decoding="async">` with lazy loading except the first three.

### Step 3. Edge cleanup

Cutouts must not show white halos: after `rembg`, apply a 1px alpha erode (`ImageFilter.MinFilter(3)` on the alpha channel) and a 0.6px alpha blur. If a cutout looks bad (missing hand, chopped shoes), flag it in the script output so I can regenerate that image.

### Step 4. Fallback

If `public/models/` is empty when the app starts, render clean SVG silhouettes of the same canvas size so the carousel still runs and I can see the layout.

### Rendering rule

Every model is rendered with the same CSS: `height: 58vh; width: auto; object-fit: contain; object-position: bottom;` inside a wrapper whose bottom center sits on the ring. Because all PNGs share the same canvas and feet line, all models will look the same height and stand on the same floor.

---

## DATA MODEL

```ts
export type LookItem = {
  id: string; name: string; price: number; thumb: string;
  hotspot: { x: number; y: number };   // percent within the model image
};
export type Look = {
  id: string; label: string;           // e.g. "Gallery Opening"
  image: string;                       // /models/look-01.png
  items: LookItem[];                   // 3 items per model
};
```

Seed 8 looks (3 items each). Item thumbnails can be simple colored squares if no product images exist.

---

## FILE STRUCTURE

```
src/
  App.tsx  main.tsx  index.css
  store/ bag.ts  ui.ts
  data/ looks.ts
  components/
    CircularCarousel.tsx   // owns rot, drag, wheel, snap, autoplay
    RingModel.tsx          // per-model transforms from rot
    LookPanel.tsx
    Timeline.tsx
    Gallery.tsx
    Hotspot.tsx
  hooks/ useRingMath.ts  useReducedMotion.ts  useKeyNav.ts
public/ models-raw/  models/
scripts/ prepare_models.py
CREDITS.md
```

---

## ACCEPTANCE CRITERIA

- [ ] All 8 models are transparent cutouts, visibly the same height, with feet on the same floor line, and no rectangular photo backgrounds anywhere
- [ ] Models move around an elliptical ring: front is largest and sharp, back ones are smaller, higher, blurred and faded; the front model is never covered
- [ ] Drag, swipe, wheel, arrows, keys and scrubber all rotate the ring with inertia and a spring snap to the nearest model
- [ ] Clicking a side model brings it to the front; clicking the front opens Gallery with a shared-layout zoom and working hotspots
- [ ] "In the Look" panel and the label cross-fade when the front model changes; "Add all to bag" updates the bag
- [ ] Idle slow rotation pauses on hover/touch and is disabled under `prefers-reduced-motion`
- [ ] Smooth 60fps at 1440x900 (limit blur to at most 8 elements, use `will-change: transform, filter`), responsive down to 390px wide (smaller ring radius, panel becomes a bottom sheet)
- [ ] `scripts/prepare_models.py` runs cleanly and prints a warning for any image that does not look full-body
- [ ] `npm run build` passes with no TypeScript errors, no console errors

---

## BUILD ORDER

1. Scaffold, Tailwind, fonts, background and floor styling
2. Data file and SVG silhouette fallback
3. `prepare_models.py` and the asset pipeline (run it if raw images exist)
4. `useRingMath` and `RingModel`, then `CircularCarousel` with drag, wheel, snap and autoplay
5. Panel, timeline, and front-index cross-fade
6. Gallery view and hotspots
7. Entrance spin-in, mobile layout, reduced motion, performance pass
8. `npm run build`, then print the run command, assumptions, and which assets are placeholders to replace

Using one person in different outfits is easier because the face, body, pose and height stay the same, so the cutouts line up on the ring automatically. The trick is to generate one base image first, then edit only the clothes.

Step 1: Base image (run once)

Full-length fashion photograph of a young man, early 20s, medium-length wavy dark hair, light brown skin, slim athletic build, 180 cm tall. He wears a plain white t-shirt, straight blue jeans and white sneakers. Standing straight facing the camera, feet shoulder-width apart, arms relaxed at his sides, neutral expression. Entire body visible from head to shoes, with a small gap above the head and below the feet. Pure flat white seamless studio background, soft even lighting, no cast shadow, no props. 85mm lens, sharp focus, portrait orientation 2:3.

Keep the result you like best as your reference image.

Step 2: Outfit changes (one per image, using the base image as reference)

Use your tool's image-edit or reference-image mode (ChatGPT, Gemini, Midjourney's character reference, or similar). Run this once per outfit, changing only the bracketed part:

Using the attached image, keep the exact same person, face, hair, body, pose, camera distance, framing and white background. Change ONLY the clothing to: [OUTFIT]. Full body from head to shoes still visible, same size and position in the frame, no cast shadow, flat white background.

Eight outfits to swap into [OUTFIT]:

oversized olive sweater, brown wide trousers, black boots
navy blazer, white shirt, beige chinos, brown loafers
light-blue denim jacket, white tee, grey baggy jeans, sneakers
black bomber jacket, black tee, wide black jeans, white sneakers
mustard yellow jumpsuit, white sneakers
beige trench coat, cream knit, dark jeans, boots
charcoal grey tailored suit, black tee, black shoes
red oversized hoodie, grey joggers, chunky sneakers

Step 3: Process the images

Save the 8 images in public/models-raw/.
Run the same prepare_models.py from the circular carousel prompt. Because the person and framing are identical, every cutout should come out the same height with feet on the same floor line.
If one image has a drifting pose, crop, or a face that no longer matches, regenerate just that one with the same edit prompt.

If you can't use a reference image, put the person's full description (age, hair, skin tone, build) at the start of every prompt. The face will drift a little between images, but at carousel size that's barely noticeable.

If you want, I can add this to the circular carousel .md as the default asset route.