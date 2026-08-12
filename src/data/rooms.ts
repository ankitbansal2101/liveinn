export type RoomId = "single-ac" | "double-ac" | "double-non-ac" | "triple-non-ac";

export type RoomType = {
  id: RoomId;
  slug: string;
  occupancy: "Single Sharing" | "Double Sharing" | "Triple Sharing";
  name: string;
  shortName: string;
  price: number;
  priceLabel: string;
  cooling: "AC" | "Non-AC" | "AC & Non-AC";
  occupancyCount: number;
  badge?: string;
  image: string;
  features: string[];
  amenities: string[];
  description: string;
};

export const ROOMS: RoomType[] = [
  {
    id: "single-ac",
    slug: "private-room",
    occupancy: "Single Sharing",
    name: "Private Room",
    shortName: "Single Sharing (AC)",
    price: 18000,
    priceLabel: "₹18,000/month",
    cooling: "AC",
    occupancyCount: 1,
    badge: "Most Private",
    image: "/images/room-single.jpg",
    features: [
      "Private space — no roommate",
      "Full air conditioning",
      "Dedicated work desk",
      "Attached washroom",
    ],
    amenities: ["WiFi", "Housekeeping", "Power backup", "Attached bathroom"],
    description:
      "Full privacy with air conditioning, a dedicated work desk and an attached washroom. Built for professionals who want a quiet, private room near work.",
  },
  {
    id: "double-ac",
    slug: "twin-sharing",
    occupancy: "Double Sharing",
    name: "Twin Sharing",
    shortName: "Double Sharing (AC)",
    price: 13000,
    priceLabel: "₹13,000/month",
    cooling: "AC & Non-AC",
    occupancyCount: 2,
    badge: "Best Seller",
    image: "/images/room-double.jpg",
    features: [
      "Share with one professional",
      "AC and Non-AC options",
      "Individual wardrobes with lock",
      "Study desk per person",
    ],
    amenities: ["WiFi", "Housekeeping", "Power backup", "Individual lockers"],
    description:
      "The most popular choice. Share with one working professional, with AC and Non-AC options, individual wardrobes and a spacious layout.",
  },
  {
    id: "triple-non-ac",
    slug: "budget-saver",
    occupancy: "Triple Sharing",
    name: "Budget Saver",
    shortName: "Triple Sharing (Non-AC)",
    price: 10000,
    priceLabel: "₹10,000/month",
    cooling: "Non-AC",
    occupancyCount: 3,
    badge: "Lowest Price",
    image: "/images/room-triple.jpg",
    features: [
      "Most cost effective",
      "Well ventilated",
      "Secure personal locker",
      "Regular housekeeping",
    ],
    amenities: ["WiFi", "Housekeeping", "Power backup", "Secure lockers"],
    description:
      "The best-value room at Liveinn. Well-ventilated triple sharing with a personal locker, WiFi and daily cleaning — from ₹10,000/month.",
  },
];

export const ROOM_FORM_OPTIONS = [
  { id: "single-ac", label: "Single Sharing (AC) — ₹18,000/month" },
  { id: "double-ac", label: "Double Sharing (AC) — ₹13,000/month" },
  { id: "double-non-ac", label: "Double Sharing (Non-AC)" },
  { id: "triple-non-ac", label: "Triple Sharing (Non-AC) — ₹10,000/month" },
] as const;

export const INCLUSIONS = [
  { name: "High-speed WiFi", triple: true, double: true, single: true },
  { name: "Daily housekeeping", triple: true, double: true, single: true },
  { name: "24/7 CCTV + Biometric entry", triple: true, double: true, single: true },
  { name: "Power backup", triple: true, double: true, single: true },
  { name: "RO drinking water", triple: true, double: true, single: true },
  { name: "Laundry facility", triple: true, double: true, single: true },
  { name: "Air conditioning", triple: false, double: true, single: true },
  { name: "Attached washroom", triple: false, double: false, single: true },
  { name: "Optional meals (extra)", triple: true, double: true, single: true },
] as const;
