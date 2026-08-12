export type Landmark = {
  id: string;
  name: string;
  time: string;
  minutes: number;
  mode: "Walk" | "Auto" | "Cab";
  href?: string;
};

export const LANDMARKS: Landmark[] = [
  { id: "lt", name: "L&T Gate 7", time: "5 min", minutes: 5, mode: "Walk", href: "/pg-near-lt-powai" },
  { id: "saki-naka", name: "Saki Naka Metro", time: "6 min", minutes: 6, mode: "Auto", href: "/pg-near-metro-andheri-east" },
  { id: "hiranandani", name: "Hiranandani Gardens", time: "7 min", minutes: 7, mode: "Auto", href: "/pg-near-hiranandani" },
  { id: "tcs-saki", name: "TCS Saki Naka", time: "7 min", minutes: 7, mode: "Auto", href: "/pg-near-tcs-powai" },
  { id: "seepz", name: "SEEPZ Gate 3", time: "8 min", minutes: 8, mode: "Auto", href: "/pg-near-seepz" },
  { id: "andheri-stn", name: "Andheri Railway Station", time: "8 min", minutes: 8, mode: "Auto" },
  { id: "tcs-powai", name: "TCS Powai", time: "8 min", minutes: 8, mode: "Auto", href: "/pg-near-tcs-powai" },
  { id: "chakala", name: "Chakala Metro", time: "10 min", minutes: 10, mode: "Auto", href: "/pg-near-metro-andheri-east" },
  { id: "marol", name: "Marol Naka Metro", time: "10 min", minutes: 10, mode: "Auto", href: "/pg-near-metro-andheri-east" },
  { id: "iit", name: "IIT Bombay", time: "12 min", minutes: 12, mode: "Auto", href: "/pg-near-iit-bombay" },
  { id: "midc", name: "MIDC Andheri East", time: "12 min", minutes: 12, mode: "Auto" },
  { id: "airport", name: "Airport T2", time: "15 min", minutes: 15, mode: "Cab" },
];

export const HOME_LANDMARKS = LANDMARKS.filter((l) =>
  ["lt", "hiranandani", "seepz", "saki-naka", "chakala", "iit", "airport"].includes(l.id)
);
