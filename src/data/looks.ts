export type LookItem = {
  id: string;
  name: string;
  price: number;
  thumb: string;
  category: 'top' | 'bottom' | 'shoes' | 'accessory';
  hotspot: { x: number; y: number }; // percentage within model image
};

export type Look = {
  id: string;
  code: string; // e.g. "01", "02"
  label: string; // e.g. "Gallery Opening"
  tagline: string;
  image: string; // cutout PNG with transparent background
  items: LookItem[];
  bundleDiscount: number;
};

export const looksData: Look[] = [
  {
    id: "look-01",
    code: "01",
    label: "Gallery Opening",
    tagline: "Oversized olive sweater layered over deep brown wide-leg trousers.",
    image: "/models/look-01.png",
    bundleDiscount: 50,
    items: [
      {
        id: "item-101",
        name: "Oversized Olive Knit Sweater",
        price: 175,
        category: "top",
        thumb: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=400&auto=format&fit=crop",
        hotspot: { x: 50, y: 35 },
      },
      {
        id: "item-102",
        name: "Brown Wide-Leg Trousers",
        price: 140,
        category: "bottom",
        thumb: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?q=80&w=400&auto=format&fit=crop",
        hotspot: { x: 50, y: 65 },
      },
      {
        id: "item-103",
        name: "Matte Black Utility Boots",
        price: 165,
        category: "shoes",
        thumb: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=400&auto=format&fit=crop",
        hotspot: { x: 50, y: 92 },
      },
    ],
  },
  {
    id: "look-02",
    code: "02",
    label: "Raw Box Tee & Denim",
    tagline: "Heavyweight drop-shoulder white tee paired with washed indigo denim.",
    image: "/models/look-02.png",
    bundleDiscount: 45,
    items: [
      {
        id: "item-201",
        name: "Heavyweight Box Tee Raw White",
        price: 85,
        category: "top",
        thumb: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=400&auto=format&fit=crop",
        hotspot: { x: 50, y: 33 },
      },
      {
        id: "item-202",
        name: "Washed Indigo Baggy Jeans",
        price: 155,
        category: "bottom",
        thumb: "https://images.unsplash.com/photo-1542272604-780c96856592?q=80&w=400&auto=format&fit=crop",
        hotspot: { x: 50, y: 64 },
      },
      {
        id: "item-203",
        name: "Air Jordan 12 Retro White",
        price: 149,
        category: "shoes",
        thumb: "https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=400&auto=format&fit=crop",
        hotspot: { x: 50, y: 92 },
      },
    ],
  },
  {
    id: "look-03",
    code: "03",
    label: "Sartorial Navy & Chino",
    tagline: "Structured navy wool blazer over crisp shirting and relaxed beige chinos.",
    image: "/models/look-03.png",
    bundleDiscount: 60,
    items: [
      {
        id: "item-301",
        name: "Unstructured Navy Club Blazer",
        price: 240,
        category: "top",
        thumb: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=400&auto=format&fit=crop",
        hotspot: { x: 50, y: 34 },
      },
      {
        id: "item-302",
        name: "Pleated Beige Cotton Chinos",
        price: 130,
        category: "bottom",
        thumb: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=400&auto=format&fit=crop",
        hotspot: { x: 50, y: 65 },
      },
      {
        id: "item-303",
        name: "Cognac Burnished Loafers",
        price: 180,
        category: "shoes",
        thumb: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=400&auto=format&fit=crop",
        hotspot: { x: 50, y: 92 },
      },
    ],
  },
  {
    id: "look-04",
    code: "04",
    label: "Streetwear Bomber Noir",
    tagline: "Technical flight satin bomber with jet black wide-leg selvedge denim.",
    image: "/models/look-04.png",
    bundleDiscount: 55,
    items: [
      {
        id: "item-401",
        name: "MA-1 Technical Bomber Jacket",
        price: 210,
        category: "top",
        thumb: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=400&auto=format&fit=crop",
        hotspot: { x: 50, y: 35 },
      },
      {
        id: "item-402",
        name: "Wide Jet Black Denim",
        price: 145,
        category: "bottom",
        thumb: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?q=80&w=400&auto=format&fit=crop",
        hotspot: { x: 50, y: 64 },
      },
      {
        id: "item-403",
        name: "Luka 5 Court Sneakers",
        price: 149,
        category: "shoes",
        thumb: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?q=80&w=400&auto=format&fit=crop",
        hotspot: { x: 50, y: 92 },
      },
    ],
  },
  {
    id: "look-05",
    code: "05",
    label: "Mustard Boiler Jumpsuit",
    tagline: "Architectural workwear jumpsuit cut from durable organic cotton twill.",
    image: "/models/look-05.png",
    bundleDiscount: 40,
    items: [
      {
        id: "item-501",
        name: "Mustard Studio Boiler Jumpsuit",
        price: 220,
        category: "top",
        thumb: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=400&auto=format&fit=crop",
        hotspot: { x: 50, y: 40 },
      },
      {
        id: "item-502",
        name: "Cinch Twill Belt",
        price: 55,
        category: "accessory",
        thumb: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=400&auto=format&fit=crop",
        hotspot: { x: 50, y: 55 },
      },
      {
        id: "item-503",
        name: "Minimalist Leather Low-Tops",
        price: 135,
        category: "shoes",
        thumb: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=400&auto=format&fit=crop",
        hotspot: { x: 50, y: 92 },
      },
    ],
  },
  {
    id: "look-06",
    code: "06",
    label: "Beige Trench Ensemble",
    tagline: "Double-breasted storm flap trench draped over raw hem denim.",
    image: "/models/look-06.png",
    bundleDiscount: 65,
    items: [
      {
        id: "item-601",
        name: "Oversized Beige Storm Trench",
        price: 285,
        category: "top",
        thumb: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=400&auto=format&fit=crop",
        hotspot: { x: 50, y: 35 },
      },
      {
        id: "item-602",
        name: "Dark Indigo Slouch Jeans",
        price: 140,
        category: "bottom",
        thumb: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=400&auto=format&fit=crop",
        hotspot: { x: 50, y: 65 },
      },
      {
        id: "item-603",
        name: "Chelsea Lug Boots",
        price: 175,
        category: "shoes",
        thumb: "https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?q=80&w=400&auto=format&fit=crop",
        hotspot: { x: 50, y: 92 },
      },
    ],
  },
  {
    id: "look-07",
    code: "07",
    label: "Charcoal Tailored Suit",
    tagline: "Single-breasted relaxed charcoal tailoring with fluid pleated trouser.",
    image: "/models/look-07.png",
    bundleDiscount: 75,
    items: [
      {
        id: "item-701",
        name: "Relaxed Charcoal Suit Jacket",
        price: 260,
        category: "top",
        thumb: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=400&auto=format&fit=crop",
        hotspot: { x: 50, y: 35 },
      },
      {
        id: "item-702",
        name: "Pleated Charcoal Wool Trousers",
        price: 160,
        category: "bottom",
        thumb: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?q=80&w=400&auto=format&fit=crop",
        hotspot: { x: 50, y: 65 },
      },
      {
        id: "item-703",
        name: "Derby Polished Oxfords",
        price: 190,
        category: "shoes",
        thumb: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?q=80&w=400&auto=format&fit=crop",
        hotspot: { x: 50, y: 92 },
      },
    ],
  },
  {
    id: "look-08",
    code: "08",
    label: "Red Oversized Hoodie",
    tagline: "Heavy 500gsm scarlet fleece hoodie with heather grey relaxed joggers.",
    image: "/models/look-08.png",
    bundleDiscount: 40,
    items: [
      {
        id: "item-801",
        name: "Scarlet Heavy Drop Hoodie",
        price: 135,
        category: "top",
        thumb: "https://images.unsplash.com/photo-1576995853123-5a10305d93c0?q=80&w=400&auto=format&fit=crop",
        hotspot: { x: 50, y: 34 },
      },
      {
        id: "item-802",
        name: "Heather Fog Heavy Joggers",
        price: 110,
        category: "bottom",
        thumb: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=400&auto=format&fit=crop",
        hotspot: { x: 50, y: 64 },
      },
      {
        id: "item-803",
        name: "Tatum 5 Orbit Sneaker",
        price: 149,
        category: "shoes",
        thumb: "https://images.unsplash.com/photo-1549298916-b41d501d3772?q=80&w=400&auto=format&fit=crop",
        hotspot: { x: 50, y: 92 },
      },
    ],
  },
];
