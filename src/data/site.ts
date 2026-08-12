export const SITE = {
  name: "Liveinn",
  legalName: "Liveinn Apartments",
  tagline: "Your home near work.",
  description:
    "Zero brokerage PG in Andheri East & Powai for professionals. AC rooms near L&T, SEEPZ & Metro from ₹10,000/month. WiFi, food & housekeeping included.",
  url: "https://liveinn.co.in",
  phone: "+919702627747",
  phoneDisplay: "+91 97026 27747",
  email: "contact@liveinn.co.in",
  complaintsEmail: "liveinnapartments@gmail.com",
  founded: 2019,
  rating: 4.7,
  reviewCount: 187,
  residents: 500,
  beds: 100,
  years: 5,
  address: {
    line1: "312, Solaris 2, Saki Vihar Road",
    line2: "Near L&T Gate 7, Powai, Andheri East",
    city: "Mumbai",
    pincode: "400072",
    state: "Maharashtra",
    country: "India",
    full: "312, Solaris 2, Saki Vihar Road, Near L&T Gate 7, Powai, Andheri East, Mumbai 400072",
    mapsUrl: "https://maps.app.goo.gl/3gZ6fndtpTQidqzR6",
  },
  visitHours: "7 days a week, 9 AM – 9 PM",
  visitSla: "We confirm a visit slot within 30 minutes.",
} as const;

export const WHATSAPP_NUMBER = "919702627747";

export function whatsappUrl(message?: string) {
  const text = encodeURIComponent(
    message ??
      "Hi Liveinn, I would like to book a free visit to your PG in Powai / Andheri East."
  );
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

export function bookingWhatsAppMessage(name: string, mobile: string, roomType: string) {
  return `Hi Liveinn, I would like to book a free visit.

Name: ${name}
Mobile: ${mobile}
Room type: ${roomType}

Please confirm a slot.`;
}

export const COMPANIES = [
  "L&T",
  "TCS",
  "Accenture",
  "Nomura",
  "Cognizant",
  "Deloitte",
  "KPMG",
  "Capgemini",
  "J.P. Morgan",
] as const;
