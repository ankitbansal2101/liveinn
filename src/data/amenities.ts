export type Amenity = {
  id: string;
  name: string;
  detail: string;
  group: "comfort" | "security" | "daily";
};

export const AMENITIES: Amenity[] = [
  { id: "wifi", name: "High-Speed WiFi", detail: "WFH-ready, seamless connectivity", group: "comfort" },
  { id: "ac", name: "Air Conditioning", detail: "Included in single & double rooms", group: "comfort" },
  { id: "desk", name: "Study Desk", detail: "A dedicated place to work", group: "comfort" },
  { id: "bathroom", name: "Attached Bathroom", detail: "In private single rooms", group: "comfort" },
  { id: "security", name: "24/7 Security", detail: "CCTV surveillance around the clock", group: "security" },
  { id: "biometric", name: "Biometric Entry", detail: "Residents only. No walk-ins.", group: "security" },
  { id: "cctv", name: "CCTV", detail: "Monitored common areas", group: "security" },
  { id: "backup", name: "Power Backup", detail: "24/7 uninterrupted supply", group: "daily" },
  { id: "housekeeping", name: "Housekeeping", detail: "Daily cleaning, every day", group: "daily" },
  { id: "water", name: "RO Water", detail: "Purified drinking water, 24/7", group: "daily" },
  { id: "laundry", name: "Laundry", detail: "In-house laundry facility", group: "daily" },
  { id: "meals", name: "Meals", detail: "Optional home-style veg & non-veg", group: "daily" },
];

export const COMPARISON_ROWS = [
  {
    feature: "Brokerage",
    liveinn: "Zero brokerage",
    typical: "1–2 months fee",
    liveinnWins: true,
  },
  {
    feature: "Management",
    liveinn: "Professionally managed",
    typical: "Unmanaged / absentee landlord",
    liveinnWins: true,
  },
  {
    feature: "Housekeeping",
    liveinn: "Daily cleaning included",
    typical: "Irregular or self-managed",
    liveinnWins: true,
  },
  {
    feature: "WiFi",
    liveinn: "High-speed WiFi included",
    typical: "Often charged extra",
    liveinnWins: true,
  },
  {
    feature: "Power backup",
    liveinn: "24/7 included",
    typical: "Rare or paid separately",
    liveinnWins: true,
  },
  {
    feature: "Security",
    liveinn: "CCTV + biometric entry",
    typical: "Limited or none",
    liveinnWins: true,
  },
  {
    feature: "Maintenance",
    liveinn: "Managed & responsive",
    typical: "Poor / delayed",
    liveinnWins: true,
  },
  {
    feature: "Pricing",
    liveinn: "Transparent, no hidden charges",
    typical: "Hidden extras common",
    liveinnWins: true,
  },
  {
    feature: "Deposit",
    liveinn: "2 months, fully refundable",
    typical: "Often unclear / delayed",
    liveinnWins: true,
  },
] as const;

/** @deprecated prefer COMPARISON_ROWS */
export const COMPARISON = {
  liveinn: [
    "Zero brokerage",
    "Professionally managed",
    "Daily housekeeping",
    "High-speed WiFi included",
    "Power backup",
    "CCTV + biometric access",
    "Managed maintenance",
    "Transparent pricing",
  ],
  typical: [
    "Brokerage of 1–2 months",
    "Unmanaged / absentee landlord",
    "Hidden charges for WiFi & meals",
    "Poor or irregular maintenance",
    "Limited security",
  ],
};
