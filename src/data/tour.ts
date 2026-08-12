export type TourHotspot = {
  target: string;
  label: string;
  yaw: number;
  pitch: number;
};

export type TourScene = {
  id: string;
  name: string;
  image: string;
  hotspots: TourHotspot[];
};

/**
 * Central tour configuration.
 * Drop real equirectangular panoramas into /public/tour/ using these filenames
 * to replace the sample imagery. Do not change IDs without updating hotspots.
 */
export const TOUR_SCENES: TourScene[] = [
  {
    id: "room",
    name: "Room",
    image: "/tour/room.jpg",
    hotspots: [{ target: "bathroom", label: "Explore Bathroom", yaw: 0.9, pitch: -0.05 }],
  },
  {
    id: "bathroom",
    name: "Bathroom",
    image: "/tour/bathroom.jpg",
    hotspots: [{ target: "room", label: "Back to Room", yaw: -0.8, pitch: 0 }],
  },
  {
    id: "kitchen",
    name: "Kitchen",
    image: "/tour/kitchen.jpg",
    hotspots: [{ target: "common-area", label: "View Common Area", yaw: 1.1, pitch: 0 }],
  },
  {
    id: "common-area",
    name: "Common Area",
    image: "/tour/common-area.jpg",
    hotspots: [{ target: "kitchen", label: "Explore Kitchen", yaw: 0.85, pitch: -0.04 }],
  },
  {
    id: "lobby",
    name: "Lobby",
    image: "/tour/lobby.jpg",
    hotspots: [{ target: "terrace", label: "Explore Terrace", yaw: 1.3, pitch: 0.08 }],
  },
  {
    id: "terrace",
    name: "Terrace",
    image: "/tour/terrace.jpg",
    hotspots: [{ target: "lobby", label: "Back to Lobby", yaw: 3.0, pitch: -0.1 }],
  },
];

export const TOUR_DISCLAIMER =
  "Virtual tour shown for demonstration. Actual property walkthrough coming soon.";

export const TOUR_MAPS_URL = "https://maps.app.goo.gl/3gZ6fndtpTQidqzR6";
