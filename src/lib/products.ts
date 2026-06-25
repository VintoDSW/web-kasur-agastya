import p1 from "@/assets/product-1.jpg";
import p2 from "@/assets/product-2.jpg";
import p3 from "@/assets/product-3.jpg";

export type Firmness = "Soft" | "Medium" | "Firm";
export type Size = "Single" | "Queen" | "King";

export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  rating: number;
  reviews: number;
  image: string;
  gallery: string[];
  firmness: Firmness;
  sizes: Size[];
  description: string;
  layers: { title: string; body: string }[];
}

export const products: Product[] = [
  {
    id: "aurelia",
    name: "The Aurelia",
    tagline: "Cloud-soft hybrid for restorative sleep",
    price: 2480,
    rating: 4.9,
    reviews: 1284,
    image: p1,
    gallery: [p1, p2, p3],
    firmness: "Medium",
    sizes: ["Single", "Queen", "King"],
    description:
      "An eleven-layer hybrid composed of cooling Tencel, hand-tufted cashmere, and individually pocketed micro-coils. Built to cradle without compromise.",
    layers: [
      { title: "Cashmere Cooling Cover", body: "Hand-stitched Belgian cashmere with phase-change yarns that regulate temperature through the night." },
      { title: "Adaptive Memory Foam", body: "Slow-response open-cell foam that conforms in seconds and recovers without trace." },
      { title: "Pocket Spring Core", body: "Two-thousand individually wrapped micro-coils tuned to isolate motion across zones." },
      { title: "Organic Cotton Base", body: "GOTS-certified cotton encasement on a reinforced edge-support perimeter." },
    ],
  },
  {
    id: "noctis",
    name: "The Noctis",
    tagline: "Architectural firm support, hand-finished",
    price: 2980,
    rating: 4.8,
    reviews: 902,
    image: p2,
    gallery: [p2, p1, p3],
    firmness: "Firm",
    sizes: ["Queen", "King"],
    description:
      "Engineered for those who sleep on their back. A denser foam profile and zoned springs deliver postural alignment from shoulder to hip.",
    layers: [
      { title: "Linen-Wool Cover", body: "Naturally breathable linen blend that wicks moisture and stays cool to the touch." },
      { title: "High-Density Support Foam", body: "Reinforced base layer for orthopaedic-grade alignment." },
      { title: "Zoned Pocket Coils", body: "Five-zone coils that firm beneath the lumbar and yield at the shoulders." },
    ],
  },
  {
    id: "lumen",
    name: "The Lumen",
    tagline: "Plush sink-in comfort, weightless feel",
    price: 2180,
    rating: 4.9,
    reviews: 1640,
    image: p3,
    gallery: [p3, p1, p2],
    firmness: "Soft",
    sizes: ["Single", "Queen", "King"],
    description:
      "Our softest profile. Layered pillow-top construction with talalay latex for a buoyant, almost weightless feel.",
    layers: [
      { title: "Quilted Pillow-Top", body: "A four-inch hand-quilted pillow-top filled with virgin merino fibres." },
      { title: "Talalay Latex", body: "Naturally hypoallergenic latex with instant pressure relief." },
      { title: "Floating Coil Base", body: "Soft-tension micro-coils that gently float the body." },
    ],
  },
];

export const reviews = [
  { name: "Eleanor V.", rating: 5, body: "The most considered piece of furniture we've ever bought. I sleep through the night for the first time in a decade.", product: "The Aurelia" },
  { name: "Marcus H.", rating: 5, body: "Unboxing felt like opening a Hermès parcel. The mattress itself is, simply, faultless.", product: "The Noctis" },
  { name: "Priya S.", rating: 5, body: "Cooler, quieter, kinder to my back. Worth every penny — and then some.", product: "The Lumen" },
  { name: "Daniel K.", rating: 5, body: "The Noctis transformed our bedroom into a true sanctuary. Restrained luxury at its finest.", product: "The Noctis" },
  { name: "Sofia R.", rating: 5, body: "I'm a side-sleeper and the Aurelia simply disappears beneath me. Extraordinary craft.", product: "The Aurelia" },
];

export const findProduct = (id: string) => products.find((p) => p.id === id);
