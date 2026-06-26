import type { Product, Review, Order } from "@/types";

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];
const COLORS = [
  { name: "Royal Purple", hex: "#6A0DAD" },
  { name: "Blush Pink", hex: "#F4C2C2" },
  { name: "Ivory", hex: "#FFFFF0" },
  { name: "Emerald", hex: "#2E8B57" },
  { name: "Black", hex: "#1A1A1A" },
  { name: "Gold", hex: "#D4AF37" },
];

const IMG = [
  "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=85",
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=85",
  "https://images.unsplash.com/photo-1594938298603-c8148c4bbed0?auto=format&fit=crop&w=800&q=85",
  "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?auto=format&fit=crop&w=800&q=85",
  "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=85",
  "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=85",
  "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=800&q=85",
  "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=800&q=85",
  "https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=800&q=85",
  "https://images.unsplash.com/photo-1614676471928-2ed0ad1061a4?auto=format&fit=crop&w=800&q=85",
];

export const products: Product[] = [
  {
    id: "1", name: "Elegant Floral Dress", price: 15000, category: "Dresses",
    image: IMG[0], images: [IMG[0], IMG[6], IMG[9]],
    rating: 4.8, reviews: 124, sizes: SIZES,
    colors: [COLORS[0], COLORS[1], COLORS[4]],
    stock: 12,
    description: "A flowing floral dress designed to celebrate every curve. Crafted from breathable premium fabric with a relaxed silhouette, perfect for sunny Lagos afternoons or garden weddings.",
    isNew: true, bestSeller: true,
  },
  {
    id: "2", name: "Classic Pencil Skirt", price: 9500, category: "Skirts",
    image: IMG[2], images: [IMG[2], IMG[5]],
    rating: 4.6, reviews: 87, sizes: SIZES,
    colors: [COLORS[4], COLORS[0], COLORS[2]],
    stock: 25,
    description: "A tailored pencil skirt with a flattering high waist. Boardroom-ready, cocktail-perfect — the foundation of every confident wardrobe.",
    bestSeller: true,
  },
  {
    id: "3", name: "Ruffled Crop Top", price: 6500, category: "Tops",
    image: IMG[5], images: [IMG[5], IMG[8]],
    rating: 4.5, reviews: 56, sizes: SIZES.slice(0, 5),
    colors: [COLORS[1], COLORS[2], COLORS[0]],
    stock: 3,
    description: "Playful ruffles, structured shoulders. Pair with your favourite high-waisted skirt for an effortlessly feminine look.",
  },
  {
    id: "4", name: "Maxi Wrap Dress", price: 18000, category: "Dresses",
    image: IMG[1], images: [IMG[1], IMG[0], IMG[9]],
    rating: 4.9, reviews: 211, sizes: SIZES,
    colors: [COLORS[0], COLORS[3], COLORS[4]],
    stock: 8,
    description: "A floor-skimming wrap dress that whispers royalty. Adjustable waist tie and soft drape fabric for all-day grace and elegance.",
    bestSeller: true, isNew: true,
  },
  {
    id: "5", name: "Pleated Mini Skirt", price: 7800, category: "Skirts",
    image: IMG[7], images: [IMG[7], IMG[2]],
    rating: 4.4, reviews: 41, sizes: SIZES.slice(0, 5),
    colors: [COLORS[0], COLORS[1], COLORS[4]],
    stock: 18,
    description: "Sharp pleats, playful length. A youthful staple that pairs beautifully with knit tops and heels for any occasion.",
  },
  {
    id: "6", name: "Silk Blouse", price: 12000, category: "Tops",
    image: IMG[8], images: [IMG[8], IMG[5]],
    rating: 4.7, reviews: 93, sizes: SIZES,
    colors: [COLORS[2], COLORS[1], COLORS[0]],
    stock: 15,
    description: "Pure silk feel, luxurious sheen. The blouse that takes you from sunrise meetings to candle-lit dinners effortlessly.",
  },
  {
    id: "7", name: "Ankara Print Gown", price: 22000, category: "Dresses",
    image: IMG[4], images: [IMG[4], IMG[1]],
    rating: 5.0, reviews: 178, sizes: SIZES,
    colors: [COLORS[0], COLORS[3], COLORS[5]],
    stock: 6,
    description: "Hand-picked Ankara print, tailored into a regal floor-length gown. Wear your heritage — wear your confidence.",
    bestSeller: true, isNew: true,
  },
  {
    id: "8", name: "Bodycon Midi Dress", price: 13500, category: "Dresses",
    image: IMG[3], images: [IMG[3], IMG[6]],
    rating: 4.6, reviews: 102, sizes: SIZES,
    colors: [COLORS[4], COLORS[0], COLORS[3]],
    stock: 0,
    description: "Sculpted bodycon silhouette that hugs in all the right places. Stretch-blend fabric, midi length, pure confidence.",
  },
];

export const reviews: Review[] = [
  { id: "r1", customer: "Adaeze O.", rating: 5, quote: "The fit was perfect and the fabric feels luxurious. JODAMID has become my go-to for special events!", date: "2 weeks ago" },
  { id: "r2", customer: "Funmi A.", rating: 5, quote: "Fast delivery to Lagos and the Ankara gown is even more stunning in person. I get compliments every time.", date: "1 month ago" },
  { id: "r3", customer: "Chioma E.", rating: 4, quote: "Beautiful pieces and great customer service. The WhatsApp ordering made everything so easy.", date: "3 weeks ago" },
  { id: "r4", customer: "Halima B.", rating: 5, quote: "I wore the wrap dress to my sister's wedding and felt like royalty. Worth every naira.", date: "1 week ago" },
];

export const mockOrders: Order[] = [
  { id: "ORD-1042", date: "2026-06-01", itemsCount: 2, total: 33000, status: "delivered", items: [] },
  { id: "ORD-1051", date: "2026-06-08", itemsCount: 1, total: 22000, status: "shipped", items: [] },
  { id: "ORD-1063", date: "2026-06-11", itemsCount: 3, total: 41000, status: "processing", items: [] },
];

export const NIGERIAN_STATES = ["Abia","Adamawa","Akwa Ibom","Anambra","Bauchi","Bayelsa","Benue","Borno","Cross River","Delta","Ebonyi","Edo","Ekiti","Enugu","FCT - Abuja","Gombe","Imo","Jigawa","Kaduna","Kano","Katsina","Kebbi","Kogi","Kwara","Lagos","Nasarawa","Niger","Ogun","Ondo","Osun","Oyo","Plateau","Rivers","Sokoto","Taraba","Yobe","Zamfara"];

export function deliveryFeeFor(state: string): number {
  if (!state) return 0;
  const s = state.toLowerCase();
  if (["lagos","ogun","edo","delta"].some(x => s.includes(x))) return 2000;
  if (s.includes("rivers")) return 1500;
  if (["abuja","enugu","imo","anambra","ondo","osun","oyo","ekiti","cross river","akwa ibom","bayelsa","ebonyi","kogi","kwara","benue","nasarawa","plateau"].some(x => s.includes(x))) return 2500;
  if (["kaduna","kano","katsina","kebbi","sokoto","jigawa","zamfara"].some(x => s.includes(x))) return 4000;
  return 3000;
}
