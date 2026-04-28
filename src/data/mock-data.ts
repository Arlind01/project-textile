import { Product, Category }  from "@/lib/types";

export const categories: Category[] = [
  { id: 1, name: "Electronics", slug: "electronics" },
  { id: 2, name: "Clothing", slug: "clothing" },
  { id: 3, name: "Home & Garden", slug: "home-garden" },
  { id: 4, name: "Sports", slug: "sports" },
];

export const products: Product[] = [
  {
    id: 1,
    slug: "wireless-bluetooth-headphones",
    name: "Wireless Bluetooth Headphones",
    description:
      "Premium noise-cancelling wireless headphones with 30-hour battery life. Features deep bass, comfortable over-ear design, and built-in microphone for calls. Compatible with all Bluetooth devices.",
    price: 79.99,
    images: [
      { id: 1, url: "/images/placeholder.svg", alt: "Wireless Bluetooth Headphones" },
    ],
    category: categories[0],
    availability: "in_stock",
    featured: true,
  },
  {
    id: 2,
    slug: "classic-cotton-t-shirt",
    name: "Classic Cotton T-Shirt",
    description:
      "Soft 100% organic cotton t-shirt. Available in multiple colors. Perfect for everyday casual wear with a relaxed fit.",
    price: 24.99,
    images: [
      { id: 2, url: "/images/placeholder.svg", alt: "Classic Cotton T-Shirt" },
    ],
    category: categories[1],
    availability: "in_stock",
    featured: true,
  },
  {
    id: 3,
    slug: "smart-led-desk-lamp",
    name: "Smart LED Desk Lamp",
    description:
      "Touch-controlled LED desk lamp with 5 brightness levels and 3 color temperatures. USB charging port included. Energy efficient and eye-friendly.",
    price: 45.0,
    images: [
      { id: 3, url: "/images/placeholder.svg", alt: "Smart LED Desk Lamp" },
    ],
    category: categories[2],
    availability: "in_stock",
    featured: true,
  },
  {
    id: 4,
    slug: "yoga-mat-premium",
    name: "Premium Yoga Mat",
    description:
      "Extra thick 6mm yoga mat with non-slip texture. Made from eco-friendly TPE material. Includes carrying strap. Perfect for yoga, pilates, and floor exercises.",
    price: 34.99,
    images: [
      { id: 4, url: "/images/placeholder.svg", alt: "Premium Yoga Mat" },
    ],
    category: categories[3],
    availability: "in_stock",
    featured: true,
  },
  {
    id: 5,
    slug: "portable-power-bank",
    name: "Portable Power Bank 20000mAh",
    description:
      "High-capacity portable charger with dual USB-A and USB-C ports. Fast charging support. Compact and lightweight design perfect for travel.",
    price: 39.99,
    images: [
      { id: 5, url: "/images/placeholder.svg", alt: "Portable Power Bank" },
    ],
    category: categories[0],
    availability: "in_stock",
    featured: false,
  },
  {
    id: 6,
    slug: "denim-jacket-classic",
    name: "Classic Denim Jacket",
    description:
      "Timeless medium-wash denim jacket with button closure. Features two chest pockets and side pockets. Unisex fit suitable for all seasons.",
    price: 69.99,
    images: [
      { id: 6, url: "/images/placeholder.svg", alt: "Classic Denim Jacket" },
    ],
    category: categories[1],
    availability: "in_stock",
    featured: false,
  },
  {
    id: 7,
    slug: "indoor-plant-pot-set",
    name: "Ceramic Plant Pot Set (3 pcs)",
    description:
      "Set of 3 minimalist ceramic plant pots in white. Drainage holes included. Suitable for small to medium indoor plants. Modern matte finish.",
    price: 29.99,
    images: [
      { id: 7, url: "/images/placeholder.svg", alt: "Ceramic Plant Pot Set" },
    ],
    category: categories[2],
    availability: "out_of_stock",
    featured: false,
  },
  {
    id: 8,
    slug: "resistance-band-set",
    name: "Resistance Band Set (5 levels)",
    description:
      "Set of 5 latex resistance bands with varying resistance levels. Includes carrying bag and exercise guide. Great for home workouts and rehabilitation.",
    price: 19.99,
    images: [
      { id: 8, url: "/images/placeholder.svg", alt: "Resistance Band Set" },
    ],
    category: categories[3],
    availability: "in_stock",
    featured: false,
  },
];
