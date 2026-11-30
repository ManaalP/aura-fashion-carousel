# Build Spec: Fashion Carousel Storefront (React + Vite)

> Paste this file into your AI coding tool (Gemini CLI, Claude Code, Cursor, etc.) as the project brief.
> Goal: a polished, mobile-first fashion page with a hero carousel, product carousels and interactive features, using sample model-shoot photos for the clothing.

---

## 1. Tech Stack

- **React 18 + Vite** (JavaScript or TypeScript, prefer TypeScript)
- **Tailwind CSS** for styling
- **Framer Motion** for animations and transitions
- **Embla Carousel** (`embla-carousel-react` + `embla-carousel-autoplay`) for all carousels
- **Zustand** for cart and wishlist state (persist to `localStorage`)
- **lucide-react** for icons
- **React Router** only if a product detail route is added (optional)

### Setup

```bash
npm create vite@latest fashion-carousel -- --template react-ts
cd fashion-carousel
npm i framer-motion embla-carousel-react embla-carousel-autoplay zustand lucide-react
npm i -D tailwindcss @tailwindcss/vite
npm run dev
```

---

## 2. Page Structure (top to bottom)

1. **Sticky navbar**: logo, category links, search icon, wishlist icon with count, cart icon with count. Becomes translucent with blur on scroll.
2. **Hero carousel** (full-viewport): large model-shoot images, headline and CTA overlaid, autoplay every 5s, pause on hover or touch, fade or slide transition, dot and arrow controls, progress bar on the active dot.
3. **Category chips row**: All, Women, Men, Streetwear, Ethnic, Summer, Winter. Filters the product carousel below with an animated transition.
4. **"New Arrivals" product carousel**: snap-scrolling cards, drag to scroll, arrows on desktop, peek of the next card on mobile.
5. **Featured lookbook (split section)**: one big model image on one side, a vertical thumbnail carousel on the other. Clicking a thumbnail swaps the big image with a crossfade.
6. **"Trending Now" auto-scrolling marquee**: slow infinite horizontal loop of small product tiles, pauses on hover.
7. **Shop by color / style strip**: swatch carousel, selecting one filters the products.
8. **Testimonials carousel**: customer quote cards with avatar and star rating.
9. **Newsletter signup** and **footer**.

---

## 3. Features

### Product card
- Model-shoot image with a **second image on hover** (e.g. back or detail shot), crossfade
- Wishlist heart toggle (animated pop)
- Badge: "New", "Sale", "Low stock"
- Name, price, strike-through old price if on sale
- Color swatches (click to change the card image)
- "Quick View" button that appears on hover (always visible on mobile)

### Quick View modal
- Image gallery carousel with thumbnails and pinch or click to zoom
- Size selector (XS to XL) with a disabled state for out-of-stock sizes
- Color selector
- Quantity stepper
- "Add to cart" button with a success micro-animation
- Close on `Esc` or backdrop click, focus trapped inside

### Cart drawer
- Slides in from the right
- Line items with image, size, color, quantity controls and remove
- Subtotal, free-shipping progress bar (e.g. free over $100)
- Persisted in `localStorage`

### Wishlist
- Heart toggle on cards and in Quick View
- Wishlist drawer or page showing saved items with "Move to cart"

### Carousel behavior (all carousels)
- Touch and mouse drag
- Keyboard accessible (left and right arrow keys)
- Autoplay only on the hero, pausing on interaction
- Loop on hero and testimonials, non-loop with edge-disabled arrows on product rows
- `prefers-reduced-motion` respected (disable autoplay and heavy transitions)

### Extras (nice to have)
- Skeleton loaders while images load, blur-up placeholder
- Search overlay with live filtering by name
- Sort dropdown (Price low-high, high-low, Newest)
- Scroll-reveal animations on sections
- Dark mode toggle

---

## 4. Sample Data and Images

Create `src/data/products.ts`. Use sample model-shoot photos. Put your own images in `public/images/` (e.g. `public/images/look-01.jpg`) or temporarily use any royalty-free fashion photography (Unsplash, Pexels). Keep every image URL in this one file so swapping them is trivial.

```ts
export type Product = {
  id: string;
  name: string;
  category: "women" | "men" | "streetwear" | "ethnic" | "summer" | "winter";
  price: number;
  oldPrice?: number;
  badge?: "New" | "Sale" | "Low stock";
  images: string[];            // [primary, hover/back, detail...]
  colors: { name: string; hex: string; image?: string }[];
  sizes: { label: string; inStock: boolean }[];
  description: string;
};

export const products: Product[] = [
  {
    id: "p1",
    name: "Linen Wrap Dress",
    category: "women",
    price: 89,
    oldPrice: 120,
    badge: "Sale",
    images: ["/images/look-01.jpg", "/images/look-01-back.jpg"],
    colors: [
      { name: "Sand", hex: "#d9c5a0" },
      { name: "Sage", hex: "#9caf88" },
    ],
    sizes: [
      { label: "XS", inStock: true },
      { label: "S", inStock: true },
      { label: "M", inStock: true },
      { label: "L", inStock: false },
      { label: "XL", inStock: true },
    ],
    description: "Breathable linen wrap dress with a relaxed fit.",
  },
  // Add 11 or more products across categories, 2 or more images each
];

export const heroSlides = [
  { id: "h1", image: "/images/hero-01.jpg", eyebrow: "New Season", title: "Effortless Summer Edit", cta: "Shop Women" },
  { id: "h2", image: "/images/hero-02.jpg", eyebrow: "Menswear", title: "Tailored. Relaxed. Yours.", cta: "Shop Men" },
  { id: "h3", image: "/images/hero-03.jpg", eyebrow: "Streetwear", title: "Layer Up", cta: "Explore Drop" },
];
```

Image guidance: portrait 4:5 for product cards, 16:9 or 3:2 for hero slides, `object-cover` with `object-position` tuned per image so faces stay in frame. Add `loading="lazy"` for everything below the fold.

---

## 4b. Model Images from Free Stock APIs

Instead of hand-picking photos, pull fashion-model shots from a free stock-photo API. These are free-license services (not open-source code), and all three have a free tier.

| API | Free limits | Attribution | Notes |
|---|---|---|---|
| **Pexels** (recommended) | 200 requests/hour, 20,000/month | Required: show a visible "Photos provided by Pexels" link, ideally photographer credit too | Simple auth, returns ready-made `portrait` crops (800x1200) |
| **Unsplash** | 50 requests/hour in demo mode, 5,000/hour after approval | Required: credit photographer and Unsplash | Must hotlink the returned URLs and call the download-tracking endpoint when a photo is actually used |
| **Pixabay** | About 5,000 requests/hour | Not required but appreciated | Fewer editorial-quality fashion shots; good fallback |

Get keys at `pexels.com/api`, `unsplash.com/developers` and `pixabay.com/api/docs`.

### Important: do not ship the API key in the browser

Anything in a `VITE_*` env variable is visible to users. Use one of these:

1. **Build-time script (simplest, recommended for this project):** run a Node script once (`npm run fetch-images`) that calls the API with the key, then writes `src/data/images.json`. The app imports the JSON, so there are zero runtime API calls and no rate-limit worries.
2. **Tiny proxy:** a serverless function (Vercel, Netlify, Cloudflare Worker) that holds the key and forwards requests.

### `.env` (never commit; add to `.gitignore`)

```
PEXELS_API_KEY=your_key_here
UNSPLASH_ACCESS_KEY=your_key_here
```

### `scripts/fetch-images.mjs` (Pexels example)

```js
import fs from "node:fs";

const KEY = process.env.PEXELS_API_KEY;
const queries = {
  women:      "women summer dress fashion model",
  men:        "men casual fashion model",
  streetwear: "streetwear fashion model",
  ethnic:     "traditional indian wear model",
  winter:     "winter coat fashion model",
  hero:       "fashion editorial model",
};

const out = {};
for (const [category, query] of Object.entries(queries)) {
  const url = `https://api.pexels.com/v1/search?query=${encodeURIComponent(query)}` +
              `&orientation=portrait&per_page=12`;
  const res = await fetch(url, { headers: { Authorization: KEY } });
  if (!res.ok) throw new Error(`${category}: ${res.status}`);
  const data = await res.json();
  out[category] = data.photos.map((p) => ({
    id: p.id,
    src: p.src.portrait,          // 800x1200 crop, good for cards
    large: p.src.large2x,         // for Quick View zoom and hero
    alt: p.alt || `${category} fashion model`,
    photographer: p.photographer,
    photographerUrl: p.photographer_url,
    pageUrl: p.url,               // link back to Pexels
  }));
}
fs.writeFileSync("src/data/images.json", JSON.stringify(out, null, 2));
console.log("Saved src/data/images.json");
```

Run with: `node --env-file=.env scripts/fetch-images.mjs` (Node 20+). Add `"fetch-images": "node --env-file=.env scripts/fetch-images.mjs"` to `package.json` scripts.

### Unsplash variant (if preferred)

```js
const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}` +
            `&orientation=portrait&per_page=12`;
const res = await fetch(url, {
  headers: { Authorization: `Client-ID ${process.env.UNSPLASH_ACCESS_KEY}`, "Accept-Version": "v1" },
});
const { results } = await res.json();
// map: r.urls.regular, r.alt_description, r.user.name, r.links.html,
// and r.links.download_location (call it when the image is actually used)
```

### Wiring images into products

Update `src/data/products.ts` so `images` are built from `images.json` instead of local files. For example, give each product two photos from its category (first as primary, second as the hover image), and generate names, prices and sizes locally since stock APIs only supply photos. Fallback if `images.json` is missing: a local placeholder in `public/images/placeholder.jpg`.

### Attribution UI (required)

- Footer line: "Photos provided by [Pexels](https://www.pexels.com)" (or Unsplash).
- Quick View modal: small caption "Photo by {photographer} on Pexels" linking to `pageUrl`.
- Keep the photographer link visible on the lookbook section too.

### Caveats

- Stock "model" photos are not real products from a brand. Label the site as a demo or portfolio project and do not sell items with these images.
- Check each API's current terms before publishing publicly. Limits and rules can change.
- Pexels and Unsplash searches return people photos with varied quality, so add a quick manual pass: remove duplicates and off-topic results from `images.json`.

---

## 4c. Options With NO API Key

Use these if you do not want to sign up for anything. They are listed from most to least recommended for real "model shoot" visuals.

### Option A: Download a photo pack once (best quality, zero setup)

Browse `pexels.com` or `unsplash.com` in the browser, search "fashion model", "streetwear model", "summer dress model", and download 20-30 portrait photos (no account needed for Pexels downloads). Save them as `public/images/women-01.jpg`, `men-01.jpg` and so on, then list them in `src/data/products.ts`. This gives you consistent, editorial-quality model shots and no runtime dependency. Keep the photographer credit in a `CREDITS.md` and a footer line.

### Option B: Wikimedia Commons API (no key, CORS enabled)

Free-license photos, searchable directly from the browser. Quality and consistency are uneven, and each image has its own license, so show the author and license from the returned metadata.

```ts
// src/api/commons.ts
export async function searchCommons(query: string, limit = 12) {
  const params = new URLSearchParams({
    action: "query",
    generator: "search",
    gsrsearch: `${query} filetype:bitmap`,
    gsrnamespace: "6",              // File: namespace
    gsrlimit: String(limit),
    prop: "imageinfo",
    iiprop: "url|extmetadata",
    iiurlwidth: "800",
    format: "json",
    origin: "*",                    // enables CORS without a key
  });
  const res = await fetch(`https://commons.wikimedia.org/w/api.php?${params}`);
  const data = await res.json();
  return Object.values<any>(data.query?.pages ?? {}).map((p) => {
    const info = p.imageinfo?.[0];
    return {
      id: p.pageid,
      src: info?.thumburl,
      alt: p.title.replace("File:", ""),
      author: info?.extmetadata?.Artist?.value,         // may contain HTML, sanitize or strip tags
      license: info?.extmetadata?.LicenseShortName?.value,
      pageUrl: info?.descriptionurl,
    };
  });
}
```

### Option C: DummyJSON (no key, clothing product data)

`https://dummyjson.com/products/category/womens-dresses`, `mens-shirts` and `tops` return ready-made clothing products with titles, prices, ratings and multiple images. This is useful for filling out the product catalog quickly, but the pictures are mostly product shots rather than editorial model photos, so use it for the grid and use Option A for hero and lookbook images.

```ts
const cats = ["womens-dresses", "tops", "mens-shirts"];
const results = await Promise.all(
  cats.map((c) => fetch(`https://dummyjson.com/products/category/${c}`).then((r) => r.json()))
);
const products = results.flatMap((r) =>
  r.products.map((p: any) => ({
    id: String(p.id),
    name: p.title,
    price: p.price,
    images: p.images,        // use thumbnail for cards
    category: p.category,
    description: p.description,
  }))
);
```

### Option D: Lorem Picsum (placeholder only)

`https://picsum.photos/seed/look1/800/1000` returns a random photo with no key. It is not fashion-specific, so use it only as a loading or error fallback.

### Recommended combination

Option A for hero, lookbook and testimonials, plus Option C to populate the product grid with realistic names, prices and sizes, and Option D as the `onError` fallback for any broken image.

---

## 5. Suggested Folder Structure

```
src/
  components/
    Navbar.tsx
    HeroCarousel.tsx
    CategoryChips.tsx
    ProductCarousel.tsx
    ProductCard.tsx
    QuickViewModal.tsx
    LookbookSplit.tsx
    TrendingMarquee.tsx
    TestimonialsCarousel.tsx
    CartDrawer.tsx
    WishlistDrawer.tsx
    Newsletter.tsx
    Footer.tsx
    ui/ (Button, Badge, IconButton, Skeleton)
  hooks/
    useCarouselControls.ts
    useScrolled.ts
  store/
    cartStore.ts
    wishlistStore.ts
  data/
    products.ts
    images.json        (generated by scripts/fetch-images.mjs)
  App.tsx
  main.tsx
  index.css
```

---

## 6. Design Direction

- Editorial, minimal, lots of whitespace, image-led
- Neutral palette (off-white `#faf8f5`, charcoal `#1c1c1c`, one accent such as terracotta `#c8553d`)
- Typography: a serif display font for headings (e.g. Playfair Display or Cormorant) and a clean sans for body (e.g. Inter), loaded via Google Fonts
- Large radius on cards (`rounded-2xl`), soft shadows, subtle hover scale (1.02)
- Fully responsive: 1 card visible plus peek on mobile, 2 on tablet, 4 on desktop
- Accessible: alt text on every image, visible focus rings, ARIA labels on carousel controls, color contrast AA

---

## 7. Acceptance Criteria

- [ ] Hero autoplays, pauses on hover or touch, with working dots, arrows and swipe
- [ ] Category chips filter the product carousel with a smooth animation
- [ ] Product cards swap to a hover image and change image when a color swatch is clicked
- [ ] Quick View opens, supports gallery, size, color and quantity, and adds to cart
- [ ] Cart drawer and wishlist persist after a page refresh
- [ ] Lookbook thumbnails swap the main image with a crossfade
- [ ] Marquee loops seamlessly and pauses on hover
- [ ] Works at 375px, 768px and 1440px widths with no horizontal page scroll
- [ ] Lighthouse: Performance 90 or higher, Accessibility 95 or higher
- [ ] `npm run build` succeeds with no TypeScript errors

---

## 8. Build Order (for the AI agent)

1. Scaffold the project, Tailwind, fonts and the data file with 12 sample products
2. Navbar and the hero carousel
3. ProductCard and ProductCarousel with category filter chips
4. Cart and wishlist stores, with the cart drawer
5. Quick View modal
6. Lookbook, marquee, testimonials, newsletter, footer
7. Polish: animations, skeletons, reduced-motion, accessibility pass
8. Test at all breakpoints and run a production build

---

## 9. Notes

- This spec is based on a typical modern fashion-storefront carousel experience. If the reference video has any specific feature not listed above (for example a virtual try-on, 3D tilt cards, a parallax hero, a vertical reel-style scroller or a before/after slider), add it as a section under **Features** before handing this to your coding agent.