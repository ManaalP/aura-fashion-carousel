export type ProductCategory = "all" | "women" | "men" | "streetwear" | "ethnic" | "summer" | "winter";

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
  photographer?: string;
  photographerUrl?: string;
};

export type HeroSlide = {
  id: string;
  image: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  cta: string;
  category: ProductCategory;
  photographer: string;
};

export const heroSlides: HeroSlide[] = [
  {
    id: "h1",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop",
    eyebrow: "New Season 2026",
    title: "Effortless Summer Edit",
    subtitle: "Airy linens, sun-kissed neutrals, and tailored drapes designed for radiant warmth.",
    cta: "Shop The Collection",
    category: "summer",
    photographer: "Tamara Bellis"
  },
  {
    id: "h2",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2000&auto=format&fit=crop",
    eyebrow: "Haute Streetwear",
    title: "Sculpted In Movement",
    subtitle: "Structured silhouettes meet relaxed fluid drape. Engineered for contemporary city life.",
    cta: "Explore Drop",
    category: "streetwear",
    photographer: "Dom Hill"
  },
  {
    id: "h3",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=2000&auto=format&fit=crop",
    eyebrow: "Menswear Atelier",
    title: "Tailored. Relaxed. Yours.",
    subtitle: "Precision-cut wool overcoats and relaxed silk-cashmere sweaters crafted to endure.",
    cta: "Discover Menswear",
    category: "men",
    photographer: "Aperture Vintage"
  },
  {
    id: "h4",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=2000&auto=format&fit=crop",
    eyebrow: "Artisanal Heritage",
    title: "The Modern Ethnic Loom",
    subtitle: "Intricate hand-embroidered textiles woven with ancestral poise for the modern salon.",
    cta: "View Heritage",
    category: "ethnic",
    photographer: "Lucas Lenzi"
  }
];

export const products: Product[] = [
  {
    id: "p1",
    name: "Linen Wrap Riviera Dress",
    category: "women",
    price: 145,
    oldPrice: 195,
    badge: "Sale",
    images: [
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1200&auto=format&fit=crop"
    ],
    colors: [
      { name: "Sand", hex: "#d9c5a0", image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1200&auto=format&fit=crop" },
      { name: "Sage", hex: "#9caf88", image: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?q=80&w=1200&auto=format&fit=crop" },
      { name: "Terracotta", hex: "#c8553d" }
    ],
    sizes: [
      { label: "XS", inStock: true },
      { label: "S", inStock: true },
      { label: "M", inStock: true },
      { label: "L", inStock: false },
      { label: "XL", inStock: true }
    ],
    description: "Breathable pure European linen wrap dress with waist tie and fluid asymmetric hemline.",
    photographer: "Valerie Elash",
    photographerUrl: "https://unsplash.com"
  },
  {
    id: "p2",
    name: "Overcoat In Virgin Wool",
    category: "men",
    price: 320,
    badge: "New",
    images: [
      "https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop"
    ],
    colors: [
      { name: "Charcoal", hex: "#1c1c1c", image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=1200&auto=format&fit=crop" },
      { name: "Camel", hex: "#c19a6b", image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=1200&auto=format&fit=crop" }
    ],
    sizes: [
      { label: "S", inStock: true },
      { label: "M", inStock: true },
      { label: "L", inStock: true },
      { label: "XL", inStock: true }
    ],
    description: "Tailored double-breasted longline coat cut from heavyweight Italian wool blend.",
    photographer: "Hunters Race",
    photographerUrl: "https://unsplash.com"
  },
  {
    id: "p3",
    name: "Oversized Utility Cargo Parka",
    category: "streetwear",
    price: 210,
    badge: "Low stock",
    images: [
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1200&auto=format&fit=crop"
    ],
    colors: [
      { name: "Onyx", hex: "#222222" },
      { name: "Olive Drab", hex: "#556b2f" }
    ],
    sizes: [
      { label: "XS", inStock: false },
      { label: "S", inStock: true },
      { label: "M", inStock: true },
      { label: "L", inStock: true }
    ],
    description: "Water-repellent technical canvas shell with modular magnetic pockets and cinched cuffs.",
    photographer: "Alireza Dolati",
    photographerUrl: "https://unsplash.com"
  },
  {
    id: "p4",
    name: "Silk Chanderi Embroidered Kurta",
    category: "ethnic",
    price: 180,
    oldPrice: 240,
    badge: "Sale",
    images: [
      "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1200&auto=format&fit=crop"
    ],
    colors: [
      { name: "Ivory", hex: "#faf0e6" },
      { name: "Mustard Gold", hex: "#e1ad01" }
    ],
    sizes: [
      { label: "S", inStock: true },
      { label: "M", inStock: true },
      { label: "L", inStock: true },
      { label: "XL", inStock: false }
    ],
    description: "Handcrafted pure silk kurta featuring delicate zari needlework and mother-of-pearl buttons.",
    photographer: "Fidel Fernando",
    photographerUrl: "https://unsplash.com"
  },
  {
    id: "p5",
    name: "Pleated Silk Resort Blouse",
    category: "summer",
    price: 115,
    images: [
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop"
    ],
    colors: [
      { name: "Cream", hex: "#fffdd0" },
      { name: "Rose Blush", hex: "#de5d83" }
    ],
    sizes: [
      { label: "XS", inStock: true },
      { label: "S", inStock: true },
      { label: "M", inStock: true },
      { label: "L", inStock: true }
    ],
    description: "Sunburst accordion pleating crafted from pure crepe de chine silk with mother-of-pearl collar clasp.",
    photographer: "Aiony Haust",
    photographerUrl: "https://unsplash.com"
  },
  {
    id: "p6",
    name: "Heavy Cashmere Turtleneck",
    category: "winter",
    price: 275,
    badge: "New",
    images: [
      "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=1200&auto=format&fit=crop"
    ],
    colors: [
      { name: "Oatmeal", hex: "#e3dac9" },
      { name: "Charcoal", hex: "#2b2b2b" }
    ],
    sizes: [
      { label: "S", inStock: true },
      { label: "M", inStock: true },
      { label: "L", inStock: true },
      { label: "XL", inStock: true }
    ],
    description: "7-gauge Mongolian cashmere knit featuring ribbed cuffs and a relaxed drop-shoulder cut.",
    photographer: "Kari Shea",
    photographerUrl: "https://unsplash.com"
  },
  {
    id: "p7",
    name: "Draped Asymmetric Midi Skirt",
    category: "women",
    price: 130,
    images: [
      "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=1200&auto=format&fit=crop"
    ],
    colors: [
      { name: "Espresso", hex: "#362b28" },
      { name: "Sand", hex: "#d9c5a0" }
    ],
    sizes: [
      { label: "XS", inStock: true },
      { label: "S", inStock: true },
      { label: "M", inStock: false },
      { label: "L", inStock: true }
    ],
    description: "Bias-cut satin skirt with elegant side drape and concealed side zip fastening.",
    photographer: "Pete Bellis",
    photographerUrl: "https://unsplash.com"
  },
  {
    id: "p8",
    name: "Brushed Flannel Overshirt",
    category: "men",
    price: 125,
    oldPrice: 160,
    badge: "Sale",
    images: [
      "https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1200&auto=format&fit=crop"
    ],
    colors: [
      { name: "Forest Green", hex: "#228b22" },
      { name: "Navy Houndstooth", hex: "#000080" }
    ],
    sizes: [
      { label: "M", inStock: true },
      { label: "L", inStock: true },
      { label: "XL", inStock: true }
    ],
    description: "Heavyweight brushed organic cotton flannel with twin flap chest pockets and horn buttons.",
    photographer: "NordWood Themes",
    photographerUrl: "https://unsplash.com"
  },
  {
    id: "p9",
    name: "Structured Minimalist Blazer",
    category: "streetwear",
    price: 260,
    badge: "New",
    images: [
      "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1200&auto=format&fit=crop"
    ],
    colors: [
      { name: "Pitch Black", hex: "#111111" },
      { name: "Slate Grey", hex: "#708090" }
    ],
    sizes: [
      { label: "XS", inStock: true },
      { label: "S", inStock: true },
      { label: "M", inStock: true },
      { label: "L", inStock: false }
    ],
    description: "Boxy collarless blazer featuring bonded seams and concealed magnetic front placket.",
    photographer: "Laura Chouette",
    photographerUrl: "https://unsplash.com"
  },
  {
    id: "p10",
    name: "Hand-Block Printed Organza Sari",
    category: "ethnic",
    price: 245,
    badge: "Low stock",
    images: [
      "https://images.unsplash.com/photo-1617627143750-d86bc21e42bb?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1200&auto=format&fit=crop"
    ],
    colors: [
      { name: "Dusty Rose", hex: "#dcae96" },
      { name: "Sage Mist", hex: "#9caf88" }
    ],
    sizes: [
      { label: "Free Size", inStock: true }
    ],
    description: "Pure sheer silk organza drape adorned with artisan Jaipur botanical woodblock impressions.",
    photographer: "Ashwini Chaudhary",
    photographerUrl: "https://unsplash.com"
  },
  {
    id: "p11",
    name: "Relaxed Linen Camp Collar Shirt",
    category: "summer",
    price: 98,
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=1200&auto=format&fit=crop"
    ],
    colors: [
      { name: "Terracotta", hex: "#c8553d" },
      { name: "Natural Ecru", hex: "#f5f5dc" },
      { name: "Olive", hex: "#556b2f" }
    ],
    sizes: [
      { label: "S", inStock: true },
      { label: "M", inStock: true },
      { label: "L", inStock: true },
      { label: "XL", inStock: true }
    ],
    description: "Air-washed French flax linen with a notched vintage resort collar and relaxed split hem.",
    photographer: "Sanneg",
    photographerUrl: "https://unsplash.com"
  },
  {
    id: "p12",
    name: "Quilted Down Cocoon Coat",
    category: "winter",
    price: 360,
    oldPrice: 450,
    badge: "Sale",
    images: [
      "https://images.unsplash.com/photo-1544441893-675973e31985?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop"
    ],
    colors: [
      { name: "Cloud White", hex: "#f8f9fa" },
      { name: "Midnight", hex: "#191970" }
    ],
    sizes: [
      { label: "XS", inStock: true },
      { label: "S", inStock: true },
      { label: "M", inStock: true },
      { label: "L", inStock: true }
    ],
    description: "RDS-certified goose down insulation with an enveloping shawl hood and magnetic wind closure.",
    photographer: "Ksenia Chernaya",
    photographerUrl: "https://unsplash.com"
  }
];

export const lookbookItems = [
  {
    id: "lb1",
    title: "The Editorial Muse",
    season: "Autumn / Winter 26",
    quote: "Fluid tailoring that lives between monastic simplicity and architectural daring.",
    mainImage: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1600&auto=format&fit=crop",
    photographer: "Tamara Bellis",
    lookName: "Look 01 — Monolithic Trench & Raw Silk Trousers",
    tagline: "Look 01 / 05"
  },
  {
    id: "lb2",
    title: "Urban Minimalist",
    season: "Pre-Fall Capsule",
    quote: "Subtle drape, tactical utility pockets, and deep monochrome textures.",
    mainImage: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1600&auto=format&fit=crop",
    photographer: "Dom Hill",
    lookName: "Look 02 — Sculpted Technical Canvas & Ankle Boots",
    tagline: "Look 02 / 05"
  },
  {
    id: "lb3",
    title: "Riviera Solitude",
    season: "High Summer",
    quote: "Sun-bleached linen washed with sea salt and effortless Mediterranean elegance.",
    mainImage: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1600&auto=format&fit=crop",
    photographer: "Valerie Elash",
    lookName: "Look 03 — Flax Linen Asymmetric Wrap Ensemble",
    tagline: "Look 03 / 05"
  },
  {
    id: "lb4",
    title: "Heritage Weaves",
    season: "Celebration Collection",
    quote: "Centuries of artisan mastery distilled into wearable, effortless luxury.",
    mainImage: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=1600&auto=format&fit=crop",
    photographer: "Fidel Fernando",
    lookName: "Look 04 — Golden Thread Chanderi & Organza Drape",
    tagline: "Look 04 / 05"
  },
  {
    id: "lb5",
    title: "Modern Sartorial",
    season: "Winter Tailoring",
    quote: "Sharp lapels soften against pure ribbed cashmere and relaxed silhouettes.",
    mainImage: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=1600&auto=format&fit=crop",
    photographer: "Aperture Vintage",
    lookName: "Look 05 — Double-Breasted Wool & Cashmere Rollneck",
    tagline: "Look 05 / 05"
  }
];

export const testimonials = [
  {
    id: "t1",
    author: "Elena Rostova",
    role: "Creative Director, Milan",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=400&auto=format&fit=crop",
    text: "The drape of the linen wrap dress is extraordinary. You can immediately feel the weight and pedigree of the fabric. Easily the centerpiece of my warm-weather wardrobe."
  },
  {
    id: "t2",
    author: "Marcus Vance",
    role: "Architect, London",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop",
    text: "Minimalist tailoring executed with uncompromising precision. The virgin wool overcoat fits like bespoke savile row craftsmanship straight out of the box."
  },
  {
    id: "t3",
    author: "Aria Thorne",
    role: "Fashion Editor, Paris",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=400&auto=format&fit=crop",
    text: "Rarely does an online storefront recreate the tactile, elevated atmosphere of a boutique atelier so seamlessly. The swatches and quick view are sheer perfection."
  },
  {
    id: "t4",
    author: "Devon Chen",
    role: "Industrial Designer, Tokyo",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=400&auto=format&fit=crop",
    text: "The utilitarian cargo parka strikes that elusive balance between architectural silhouette and extreme durability. Unmatched attention to hardware and zippers."
  }
];
