export type Category = "Electronics" | "Clothing" | "Home";

export type Product = {
  id: string;
  name: string;
  price: number;
  category: Category;
  brand: string;
  rating: number;
  reviews: number;
  description: string;
  image: string;
  highlights: string[];
};

export const CATEGORIES: Category[] = ["Electronics", "Clothing", "Home"];

export const PRICE_FLOOR = 0;
export const PRICE_CEILING = 700;

export const products: Product[] = [
  {
    id: "running-shoes",
    name: "Running Shoes",
    price: 99,
    category: "Clothing",
    brand: "Stride",
    rating: 4.5,
    reviews: 214,
    description:
      "A light daily trainer with a breathable knit upper and a foam midsole that keeps its shape through long runs. Grippy enough for wet roads.",
    image: "/products/running-shoes.jpg",
    highlights: ["Knit upper", "Foam midsole", "Rubber outsole"],
  },
  {
    id: "wireless-headphones",
    name: "Wireless Headphones",
    price: 129,
    category: "Electronics",
    brand: "Halo Audio",
    rating: 4.7,
    reviews: 386,
    description:
      "Over-ear headphones with active noise cancelling and 40 hours of playback. Memory foam cushions stay comfortable for a full workday.",
    image: "/products/wireless-headphones.jpg",
    highlights: ["Active noise cancelling", "40h battery", "USB-C charging"],
  },
  {
    id: "backpack",
    name: "Backpack",
    price: 129,
    category: "Clothing",
    brand: "Trailhead",
    rating: 4.4,
    reviews: 168,
    description:
      "A 24L commuter pack with a padded 16 inch laptop sleeve, water resistant shell and a side pocket that fits a one litre bottle.",
    image: "/products/backpack.jpg",
    highlights: ["24L capacity", "16 inch laptop sleeve", "Water resistant"],
  },
  {
    id: "smartwatch",
    name: "Smartwatch",
    price: 249,
    category: "Electronics",
    brand: "Nexa",
    rating: 4.6,
    reviews: 302,
    description:
      "Tracks runs, sleep and heart rate on a bright always-on display. Swaps between silicone and leather bands without tools.",
    image: "/products/smartwatch.jpg",
    highlights: ["Always-on display", "Heart rate sensor", "5 ATM water resistant"],
  },
  {
    id: "sunglasses",
    name: "Sunglasses",
    price: 149,
    category: "Clothing",
    brand: "Trailhead",
    rating: 4.3,
    reviews: 97,
    description:
      "Polarised lenses in a lightweight metal frame, cut for medium faces. Blocks glare without dulling colour.",
    image: "/products/sunglasses.jpg",
    highlights: ["Polarised lenses", "Metal frame", "Hard case included"],
  },
  {
    id: "digital-camera",
    name: "Digital Camera",
    price: 499,
    category: "Electronics",
    brand: "Vantage",
    rating: 4.8,
    reviews: 143,
    description:
      "A 26MP mirrorless body with dial-based controls and film simulation modes straight out of the box. Ships with a 23mm prime lens.",
    image: "/products/digital-camera.jpg",
    highlights: ["26MP sensor", "23mm prime lens", "Film simulations"],
  },
  {
    id: "t-shirt",
    name: "T-shirt",
    price: 29,
    category: "Clothing",
    brand: "Stride",
    rating: 4.2,
    reviews: 521,
    description:
      "Heavyweight cotton tee with a boxy cut and a collar that holds up after repeated washes. Pre-shrunk, so the fit stays the same.",
    image: "/products/t-shirt.jpg",
    highlights: ["100% cotton", "Pre-shrunk", "220 gsm"],
  },
  {
    id: "smartphone",
    name: "Smartphone",
    price: 699,
    category: "Electronics",
    brand: "Nexa",
    rating: 4.7,
    reviews: 634,
    description:
      "A 6.1 inch OLED phone with a triple camera array and all-day battery. Handles games and photo edits without slowing down.",
    image: "/products/smartphone.jpg",
    highlights: ["6.1 inch OLED", "Triple camera", "128 GB storage"],
  },
  {
    id: "table-lamp",
    name: "Table Lamp",
    price: 59,
    category: "Home",
    brand: "Hearth",
    rating: 4.5,
    reviews: 76,
    description:
      "A fabric-shade lamp that throws warm light for a reading corner. Base is solid wood with a brass collar.",
    image: "/products/table-lamp.jpg",
    highlights: ["Warm 2700K light", "Wood base", "Inline dimmer"],
  },
  {
    id: "ceramic-mug",
    name: "Ceramic Mug Set",
    price: 35,
    category: "Home",
    brand: "Hearth",
    rating: 4.4,
    reviews: 289,
    description:
      "Four stoneware mugs with a matte glaze outside and a gloss interior. Thick walls keep coffee hot for longer.",
    image: "/products/ceramic-mug.jpg",
    highlights: ["Set of four", "350 ml each", "Dishwasher safe"],
  },
  {
    id: "wall-clock",
    name: "Wall Clock",
    price: 45,
    category: "Home",
    brand: "Hearth",
    rating: 4.6,
    reviews: 112,
    description:
      "A 12 inch silent clock with a slim brass rim and no ticking. Runs a year on a single AA cell.",
    image: "/products/wall-clock.jpg",
    highlights: ["12 inch dial", "Silent sweep", "Runs 12 months"],
  },
  {
    id: "bluetooth-speaker",
    name: "Bluetooth Speaker",
    price: 89,
    category: "Electronics",
    brand: "Halo Audio",
    rating: 4.5,
    reviews: 198,
    description:
      "A palm-sized speaker with a surprisingly full low end and IPX7 waterproofing. Pair two for stereo.",
    image: "/products/bluetooth-speaker.jpg",
    highlights: ["IPX7 waterproof", "12h battery", "Stereo pairing"],
  },
  {
    id: "denim-jacket",
    name: "Denim Jacket",
    price: 79,
    category: "Clothing",
    brand: "Stride",
    rating: 4.3,
    reviews: 134,
    description:
      "Mid-wash denim with a relaxed shoulder and copper hardware. Softens with wear without losing shape.",
    image: "/products/denim-jacket.jpg",
    highlights: ["Mid-wash denim", "Copper buttons", "Relaxed fit"],
  },
];

export const BRANDS = Array.from(new Set(products.map((product) => product.brand))).sort();

export function getProduct(id: string) {
  return products.find((product) => product.id === id);
}

export type Filters = {
  category: string;
  brand: string;
  query: string;
  min: number;
  max: number;
};

export function filterProducts(filters: Filters) {
  const query = filters.query.trim().toLowerCase();

  return products.filter((product) => {
    if (filters.category !== "all" && product.category.toLowerCase() !== filters.category) {
      return false;
    }
    if (filters.brand !== "all" && product.brand.toLowerCase() !== filters.brand) {
      return false;
    }
    if (product.price < filters.min || product.price > filters.max) {
      return false;
    }
    if (!query) return true;

    const haystack = `${product.name} ${product.category} ${product.brand}`.toLowerCase();
    return haystack.includes(query);
  });
}

export function parsePriceRange(value: string | null): { min: number; max: number } {
  if (!value) return { min: PRICE_FLOOR, max: PRICE_CEILING };

  const [rawMin, rawMax] = value.split("-");
  const min = Number(rawMin);
  const max = Number(rawMax);

  return {
    min: Number.isFinite(min) ? Math.max(PRICE_FLOOR, Math.min(min, PRICE_CEILING)) : PRICE_FLOOR,
    max: Number.isFinite(max) ? Math.max(PRICE_FLOOR, Math.min(max, PRICE_CEILING)) : PRICE_CEILING,
  };
}

export function formatPrice(value: number) {
  return `$${value.toLocaleString("en-US")}`;
}
