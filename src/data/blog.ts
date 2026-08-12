export type BlogPost = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  date: string;
  excerpt: string;
  sections: { heading: string; body: string }[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "pg-vs-1bhk-powai-andheri-east",
    title: "PG vs 1BHK in Powai & Andheri East: The Real Cost Comparison (2026)",
    metaTitle: "PG vs 1BHK in Powai & Andheri East: Real Cost Comparison (2026) | Liveinn",
    metaDescription:
      "Detailed 2026 cost comparison of a corporate PG versus a 1BHK in Powai and Andheri East — day-one outlay, monthly running costs, brokerage and when a flat makes sense.",
    date: "2026-04-20",
    excerpt:
      "Day-one outlay for a Liveinn PG is ₹20–36k. A 1BHK in the same corridor often needs ₹2–4 lakh before you even sleep there.",
    sections: [
      {
        heading: "What you actually pay on day one",
        body: "At Liveinn, a triple sharing room starts at ₹10,000/month and a private AC room at ₹18,000/month. You pay the first month plus a 2-month refundable deposit — ₹30,000 to ₹54,000 depending on room type — and zero brokerage. A 1BHK in Powai or Andheri East typically rents at ₹35,000–₹55,000/month. Add 1–2 months of brokerage, 2–3 months of deposit, and furnishing, and the day-one outlay is commonly ₹2–4 lakh.",
      },
      {
        heading: "Monthly running costs",
        body: "A Liveinn room includes high-speed WiFi, daily housekeeping, power backup, CCTV, biometric entry, RO water and laundry in the rent. Electricity is metered separately. Optional meals are available at nominal charges. A 1BHK adds WiFi, cooking, cleaning, society maintenance and furniture wear on top of rent. For a single professional, that gap is often ₹20,000–₹40,000 every month.",
      },
      {
        heading: "When a flat still makes sense",
        body: "A 1BHK can be the better long-term choice if you are relocating with family, need a 2+ year stay, or want a private kitchen as a non-negotiable. For most working professionals on 3–12 month deployments — or anyone who wants to walk to L&T, SEEPZ or Hiranandani — a professionally managed PG is the lower-friction, lower-cost option.",
      },
    ],
  },
  {
    slug: "checklist-before-renting-pg-mumbai",
    title: "Complete Checklist Before Renting a PG in Mumbai (2026)",
    metaTitle: "Checklist Before Renting a PG in Mumbai (2026) | Liveinn",
    metaDescription:
      "Room-by-room inspection guide, agreement clauses to demand, financial red flags, and questions to ask current residents before signing a PG in Mumbai.",
    date: "2026-04-20",
    excerpt:
      "Visit in person. Check water pressure, WiFi, lockers, and the agreement — before you transfer a deposit.",
    sections: [
      {
        heading: "Inspect the room, not the listing photos",
        body: "Check ventilation, locker quality, mattress condition, charging points, and whether the attached bathroom (if advertised) is actually attached. Ask to see a currently occupied room of the same type, not only a dressed show room.",
      },
      {
        heading: "Agreement clauses worth demanding in writing",
        body: "Lock-in period, notice period, deposit refund timeline, what electricity covers, visitor policy, and who pays for repairs. At Liveinn the deposit is 2 months and refundable within 7 working days of a clean exit, notice is 30 days in writing, and electricity is metered separately.",
      },
      {
        heading: "Financial red flags",
        body: "Brokerage on a PG, registration fees, 'token' amounts that are non-refundable, and WiFi or housekeeping billed extra after you move in. Liveinn is zero brokerage with inclusions listed up front.",
      },
    ],
  },
  {
    slug: "moving-to-mumbai-first-job-accommodation-guide",
    title: "Moving to Mumbai for Your First Job? Complete Accommodation Guide (2026)",
    metaTitle: "Moving to Mumbai for Your First Job — Accommodation Guide | Liveinn",
    metaDescription:
      "First-month cost table, office-to-neighbourhood mapping for Powai and Andheri East, documents required, and first-week essentials for new joiners.",
    date: "2026-04-20",
    excerpt:
      "If your office is in Powai, SEEPZ or Andheri East, live on Saki Vihar Road. Do not commute from the western suburbs in month one.",
    sections: [
      {
        heading: "Map the office first, then the neighbourhood",
        body: "L&T Gate 7, TCS Powai, TCS Saki Naka, Nomura, SEEPZ and MIDC all sit on the Powai–Andheri East corridor. A PG on Saki Vihar Road puts you 5 minutes from L&T Gate 7 and within 10 minutes of four Aqua Line metro stations.",
      },
      {
        heading: "Documents and first-month money",
        body: "Carry Aadhar, a passport-size photo, and your offer letter or employee ID. Interns can use a college ID and internship letter. Budget first month + 2-month deposit. At Liveinn that is ₹30,000–₹54,000 with zero brokerage.",
      },
      {
        heading: "First-week essentials",
        body: "You do not need to buy a bed, wardrobe or WiFi router. You do need a local SIM if you do not have one, UPI set up, and a visit booked before you land if possible. Liveinn confirms visit slots within 30 minutes, 7 days a week, 9 AM–9 PM.",
      },
    ],
  },
  {
    slug: "corporate-pg-vs-regular-pg-mumbai",
    title: "Corporate PG vs Regular PG in Mumbai: What's Actually Different?",
    metaTitle: "Corporate PG vs Regular PG in Mumbai | Liveinn",
    metaDescription:
      "The features that define a genuinely corporate PG, questions to ask before booking, and how to identify fake corporate PG listings in Mumbai.",
    date: "2026-04-20",
    excerpt:
      "A corporate PG is not a hostel with nicer photos. It is managed living for working professionals — security, housekeeping, and a professional crowd.",
    sections: [
      {
        heading: "What 'corporate PG' should actually mean",
        body: "A professional resident community, biometric entry, CCTV, daily housekeeping, power backup, owner-direct management, and rules that respect late office returns. Liveinn is built for working male professionals at L&T, TCS, Accenture, Nomura, Cognizant and nearby companies — not a mixed student hostel.",
      },
      {
        heading: "Questions to ask before you book",
        body: "Who lives here today? Is there biometric access? Is housekeeping daily? Is WiFi included? What is the visitor policy? How is electricity billed? What is the notice period? If the answers are vague, you are looking at an unmanaged flat share.",
      },
      {
        heading: "How to spot a fake corporate listing",
        body: "Stock photos, no address, brokerage, 'token' fees, and no option to visit. Liveinn publishes its address (312, Solaris 2, Saki Vihar Road), pricing, and a free visit flow on WhatsApp.",
      },
    ],
  },
  {
    slug: "powai-vs-andheri-east-working-professional",
    title: "Powai vs Andheri East: Which Is Better for a Working Professional? (2026)",
    metaTitle: "Powai vs Andheri East for Working Professionals (2026) | Liveinn",
    metaDescription:
      "Side-by-side comparison of office proximity, metro access, PG costs, lifestyle and a decision framework by office location.",
    date: "2026-04-20",
    excerpt:
      "If you work at L&T or Hiranandani, Powai wins. If you work at SEEPZ or MIDC, Andheri East wins. Liveinn sits on the boundary so you do not have to choose.",
    sections: [
      {
        heading: "Office proximity",
        body: "Powai is the better base for L&T Gate 7, Hiranandani Business Park, Nomura and IIT Bombay. Andheri East is the better base for SEEPZ, MIDC, Marol and Chakala. Saki Vihar Road is the spine between both.",
      },
      {
        heading: "Metro, monsoon and lifestyle",
        body: "Andheri East has stronger Aqua Line access (Saki Naka, Chakala, Marol Naka). Powai has a more self-contained retail and dining ecosystem around Hiranandani Gardens. PG rents in both pockets overlap; Liveinn rooms start at ₹10,000/month in either catchment.",
      },
      {
        heading: "A simple decision rule",
        body: "Choose by your gate, not by the locality name on a listing. If your commute is under 10 minutes, you have already won Mumbai. That is the point of a PG on Saki Vihar Road.",
      },
    ],
  },
];

export function getPost(slug: string) {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
