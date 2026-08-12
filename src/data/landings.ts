import type { FaqItem } from "./faqs";
import { HOME_FAQS } from "./faqs";

export type LandingPage = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  headline: string;
  headlineAccent: string;
  intro: string;
  stats?: { value: string; label: string }[];
  sections: { heading: string; body: string; bullets?: string[] }[];
  faqs: FaqItem[];
  related: { href: string; label: string }[];
};

export const LANDING_PAGES: LandingPage[] = [
  {
    slug: "pg-in-andheri-east",
    title: "PG in Andheri East",
    metaTitle: "PG in Andheri East | Zero Brokerage Paying Guest Near SEEPZ, MIDC & Metro | Liveinn",
    metaDescription:
      "Professional paying guest accommodation in Andheri East for working men. 100+ fully furnished beds on Saki Vihar Road — 8 minutes from SEEPZ Gate 3, 10 minutes from Chakala Metro. From ₹10,000/month.",
    eyebrow: "Zero Brokerage • Fully Furnished • Male PG",
    headline: "PG in Andheri East",
    headlineAccent: "Zero Brokerage Paying Guest Near SEEPZ, MIDC & Metro",
    intro:
      "Professional paying guest accommodation in Andheri East for working men. 100+ fully furnished beds on Saki Vihar Road — 8 minutes from SEEPZ Gate 3, 10 minutes from Chakala Metro, 5 minutes from L&T Gate 7. AC rooms, WiFi, housekeeping & food from ₹10,000/month.",
    stats: [
      { value: "₹10,000", label: "Starting rent/month" },
      { value: "₹0", label: "Brokerage" },
      { value: "5 min", label: "Walk to L&T Gate 7" },
      { value: "100+", label: "Furnished beds" },
    ],
    sections: [
      {
        heading: "Why Choose a PG in Andheri East?",
        body: "Andheri East is Mumbai's densest corporate corridor outside of BKC. It houses SEEPZ — the Santacruz Electronic Export Processing Zone — MIDC's Central Industrial Estate, Marol IT Park, and hundreds of offices spanning IT, ITES, banking, consulting and manufacturing. A paying guest accommodation in Andheri East puts you within walking distance of your workplace, saving 2–3 hours of commute every day and ₹5,000–₹8,000 per month compared to a 1BHK.\n\nThe area is served by Metro Line 1 (Versova–Ghatkopar) via Saki Naka and Marol Naka stations, Metro Line 7 via JB Nagar (Chakala) station, the Western Express Highway, JVLR and Andheri Railway Station on the Western line — making it one of the best-connected locations in Mumbai for a PG for working professionals.\n\nLiveinn's PG in Andheri East is located on Saki Vihar Road — sitting precisely on the Powai–Andheri East boundary, which means you are equidistant from both SEEPZ and L&T, covering the widest employment catchment of any PG in the corridor.",
      },
      {
        heading: "Liveinn vs Other PGs in Andheri East — Why We Stand Out",
        body: "There are hundreds of PG options in Andheri East listed on NoBroker, 99acres and OLX. Most are individual flat owners renting a spare room without any professional management. Liveinn is different — it is a purpose-built, professionally managed paying guest accommodation in Andheri East built specifically for corporate employees and working professionals. This means dedicated housekeeping staff, biometric access control, 24/7 power backup, and a curated community of working professionals — not a random mix of students and temporary residents.\n\nCompared to larger branded PG chains operating in Andheri East (Stanza Living, Zolostays), Liveinn offers the same quality of management at a lower cost, because we operate directly without franchise overheads. You deal directly with the owner — no call centers, no app-only support. Rated 4.7/5 by 187+ corporate residents, Liveinn is trusted by professionals from L&T, TCS, Accenture, Nomura, Cognizant, KPMG and Deloitte.",
      },
      {
        heading: "PG Near SEEPZ Andheri East — Closest Option on Saki Vihar Road",
        body: "SEEPZ — the Santacruz Electronic Export Processing Zone — employs tens of thousands of IT and electronics professionals across its 1,500+ units. Finding a PG near SEEPZ Andheri East that is also close to a metro station and well-managed is difficult. Liveinn fills this gap precisely. Located on Saki Vihar Road, it is one of the closest professionally managed PGs to SEEPZ Gate 3, with an auto/cab ride of 8 minutes during normal traffic.",
      },
      {
        heading: "PG Near MIDC Andheri East — Marol, Chakala & JB Nagar",
        body: "MIDC Andheri East, Marol and Chakala form one of Mumbai's oldest and densest industrial-commercial clusters, with companies across manufacturing, ITES, banking operations and logistics. A paying guest near MIDC Andheri East needs to be close to both the Aqua Line metro (Chakala/JB Nagar station) and the Western Express Highway. Liveinn is within 10–12 minutes of the Chakala Metro Station, giving MIDC workers fast metro access to the entire north-south Mumbai corridor.",
      },
    ],
    faqs: [
      {
        question: "Which is the best PG in Andheri East for working professionals?",
        answer:
          "Liveinn is one of the best-rated PGs in Andheri East, located on Saki Vihar Road near the Powai–Andheri East corridor. Zero brokerage, fully furnished AC rooms, high-speed WiFi, daily housekeeping and 24/7 biometric security — ideal for professionals at SEEPZ, MIDC, L&T, TCS, Accenture and nearby offices.",
      },
      {
        question: "What is the rent for a PG in Andheri East?",
        answer:
          "PG rent in Andheri East ranges from ₹10,000 to ₹25,000/month. At Liveinn: triple sharing starts at ₹10,000, double sharing AC at ₹13,000, and single occupancy AC at ₹18,000 — all inclusive of WiFi, housekeeping and utilities. Zero brokerage, 2-month refundable deposit.",
      },
      {
        question: "Is there a zero brokerage PG in Andheri East?",
        answer:
          "Yes. Liveinn is 100% zero brokerage — no agent fees, no hidden charges, no registration fees. You pay only the monthly rent and a refundable 2-month security deposit.",
      },
      {
        question: "Is Liveinn a male PG in Andheri East?",
        answer:
          "Yes, Liveinn is a professionally managed male PG in Andheri East for working men and corporate executives. Biometric entry, CCTV surveillance and corporate-friendly house rules create a disciplined, secure environment.",
      },
      {
        question: "How far is Liveinn from SEEPZ Gate 3 and Chakala Metro?",
        answer:
          "SEEPZ Gate 3 is approximately 8 minutes, Chakala (JB Nagar) Metro on the Aqua Line is 10 minutes, Saki Naka Metro is 6 minutes, and L&T Gate 7 is a 5-minute walk from Liveinn's Saki Vihar Road location.",
      },
      {
        question: "What amenities are included in the PG rent in Andheri East?",
        answer:
          "Every room includes high-speed WiFi, daily housekeeping, 24/7 CCTV and biometric security, power backup, RO drinking water, laundry facility and all utilities. AC is included in single and double rooms. Optional home-style meals at nominal charges.",
      },
      {
        question: "Does Liveinn offer short-term PG stays in Andheri East?",
        answer:
          "Yes. Flexible stays from 1 month onwards, ideal for interns, corporate trainees and project consultants. Long-term stays get preferential pricing.",
      },
      {
        question: "Which companies are near the Liveinn PG in Andheri East?",
        answer:
          "Within easy commute: L&T (Powai), TCS (Saki Naka & Powai), Accenture, Cognizant, Nomura, KPMG, Capgemini, Deloitte, J.P. Morgan and thousands of companies in SEEPZ, MIDC Andheri East and Hiranandani Business Park.",
      },
    ],
    related: [
      { href: "/male-pg-andheri-east", label: "Male PG in Andheri East" },
      { href: "/pg-in-powai", label: "PG in Powai" },
      { href: "/pg-near-lt-powai", label: "Corporate PG near L&T" },
      { href: "/pg-near-hiranandani", label: "PG near Hiranandani Gardens" },
      { href: "/pg-near-seepz", label: "PG near SEEPZ Mumbai" },
    ],
  },
  {
    slug: "pg-in-powai",
    title: "PG in Powai",
    metaTitle: "PG in Powai | Zero Brokerage Paying Guest Near L&T, Hiranandani & IIT Bombay | Liveinn",
    metaDescription:
      "Premium corporate paying guest in Powai on Saki Vihar Road — 5 min walk from L&T Gate 7, 7 min from Hiranandani Gardens. AC rooms, WiFi, housekeeping & food from ₹10,000/month. Zero brokerage.",
    eyebrow: "Zero Brokerage • Fully Furnished • 5 Min from L&T",
    headline: "PG in Powai",
    headlineAccent: "Zero Brokerage Paying Guest Near L&T, Hiranandani & IIT Bombay",
    intro:
      "Premium corporate paying guest in Powai on Saki Vihar Road — 5 min walk from L&T Gate 7, 7 min from Hiranandani Gardens. AC rooms, WiFi, housekeeping & food from ₹10,000/month. Zero brokerage.",
    sections: [
      {
        heading: "Why Choose a PG in Powai?",
        body: "Powai is Mumbai's premier self-contained suburb — a 4 km² planned township built around IIT Bombay that grew into one of the city's most important corporate and residential hubs. The area hosts L&T Business Park, Hiranandani Business Park, Nomura's India headquarters, TCS, Cognizant and hundreds of IT, finance, and consulting firms. For a working professional, a PG in Powai means near-zero commute.\n\nLiveinn's PG in Powai is located on Saki Vihar Road — the spine of the Powai–Andheri East corridor — within a 5-minute walk of L&T Gate 7 and 7 minutes from Hiranandani Gardens. This location also gives residents access to the Chakala and Saki Naka Metro stations (10 and 6 minutes respectively), and to Powai's excellent retail, dining, and recreational infrastructure.\n\nCompared to renting a 1BHK in Powai (₹35,000–₹55,000/month plus brokerage of 1–2 months), a fully managed PG in Powai at ₹10,000–₹18,000/month inclusive of WiFi, housekeeping, food and utilities represents a saving of ₹20,000–₹40,000 per month for a single professional.",
      },
      {
        heading: "PG Near L&T Powai — The Closest on Saki Vihar Road",
        body: "L&T's campuses — Gate 7 on Saki Vihar Road being the main one — employ tens of thousands of engineers, project managers and administrative staff. For an L&T employee, a PG near L&T Powai with a 5-minute walking distance eliminates the need for any daily commute vehicle. Liveinn is the closest professionally managed PG to L&T Gate 7 on Saki Vihar Road.",
      },
      {
        heading: "PG Near Hiranandani Powai — Within the Business Park Belt",
        body: "Hiranandani Gardens, Hiranandani Business Park (Kensington SEZ) and the surrounding Powai commercial belt house Nomura, Deloitte, CRISIL, Bayer, TCS and dozens of other major employers. A PG near Hiranandani Powai needs to balance proximity to the business park with access to the metro. Liveinn — 7 minutes from Hiranandani and 6 minutes from Saki Naka Metro — achieves both.",
      },
      {
        heading: "PG Near IIT Bombay — For Interns, Researchers & Academic Professionals",
        body: "IIT Bombay's campus is 12 minutes from Liveinn. For visiting researchers, short-term academic professionals, MBA students on internships and corporate training programmes tied to IIT Bombay, Liveinn provides a professional PG environment preferable to student hostels — with flexible 1–3 month stays specifically accommodated.",
      },
    ],
    faqs: [
      {
        question: "Which is the best PG in Powai near L&T and Hiranandani?",
        answer:
          "Liveinn is one of the best-rated PGs in Powai on Saki Vihar Road — 5 minutes from L&T Gate 7, 7 minutes from Hiranandani Gardens and 8 minutes from SEEPZ Gate 3. Zero brokerage, fully furnished AC rooms, high-speed WiFi, daily housekeeping and 24/7 biometric security.",
      },
      {
        question: "What is the rent for a PG in Powai Mumbai?",
        answer:
          "PG rent in Powai ranges from ₹10,000 to ₹25,000/month. At Liveinn: triple sharing (Non-AC) starts at ₹10,000, double sharing (AC) at ₹13,000, and single occupancy (AC) at ₹18,000. Zero brokerage, 2-month refundable deposit.",
      },
      {
        question: "Is there a zero brokerage PG near L&T Powai?",
        answer:
          "Yes. Liveinn is 100% zero brokerage — no agent fees, no hidden charges. You pay only monthly rent and a 2-month refundable security deposit.",
      },
      {
        question: "How far is the Liveinn PG from IIT Bombay and Nomura Powai?",
        answer:
          "IIT Bombay is approximately 12 minutes by auto. Nomura's Powai office is within the Hiranandani Business Park — about 7 minutes from Liveinn's Saki Vihar Road location.",
      },
      {
        question: "Is food available at the PG in Powai?",
        answer:
          "Yes. Optional home-style vegetarian and non-vegetarian meals (breakfast, lunch, dinner) are available at nominal charges. Residents can also use the shared modular kitchen.",
      },
      {
        question: "Does the PG in Powai allow short-term stays?",
        answer:
          "Yes. Flexible stays from 1 month onwards. Ideal for interns, trainees and project consultants. Long-term stays receive preferential pricing.",
      },
      {
        question: "What companies are near the PG in Powai?",
        answer:
          "L&T (Gate 7, 5 min walk), TCS Powai, Nomura Powai, Cognizant, Accenture, KPMG, Deloitte, Capgemini, J.P. Morgan and all companies in Hiranandani Business Park and SEEPZ.",
      },
      {
        question: "Is Liveinn PG in Powai a boys-only or mixed PG?",
        answer:
          "Liveinn is a professionally managed male PG, housing working male professionals and corporate executives with biometric entry, CCTV and corporate-friendly house rules.",
      },
    ],
    related: [
      { href: "/pg-in-andheri-east", label: "PG in Andheri East" },
      { href: "/pg-near-lt-powai", label: "PG near L&T Powai" },
      { href: "/pg-near-hiranandani", label: "PG near Hiranandani" },
      { href: "/pg-near-iit-bombay", label: "PG near IIT Bombay" },
    ],
  },
  {
    slug: "male-pg-andheri-east",
    title: "Male PG in Andheri East",
    metaTitle: "Male PG in Andheri East | Boys Corporate Paying Guest Near SEEPZ & MIDC | Liveinn",
    metaDescription:
      "Exclusively male paying guest accommodation in Andheri East for working professionals. Disciplined environment, biometric security, no visitors policy. Fully furnished AC rooms from ₹10,000/month — zero brokerage.",
    eyebrow: "Boys-Only • Zero Brokerage • Corporate",
    headline: "Male PG in Andheri East",
    headlineAccent: "Boys-Only Corporate Paying Guest Near SEEPZ, MIDC & Metro",
    intro:
      "Exclusively male paying guest accommodation in Andheri East for working professionals. Disciplined environment, biometric security, no visitors policy. Fully furnished AC rooms near SEEPZ, MIDC & Chakala Metro from ₹10,000/month — zero brokerage.",
    stats: [
      { value: "₹10,000", label: "Starting rent/month" },
      { value: "₹0", label: "Brokerage" },
      { value: "100%", label: "Male-only residents" },
      { value: "24/7", label: "Biometric + CCTV" },
    ],
    sections: [
      {
        heading: "Why Choose a Male PG in Andheri East?",
        body: "A male-only or boys-only PG in Andheri East offers distinct advantages for working professionals. The environment is calibrated for men's corporate lifestyles — earlier alarm times, late-night returns from office, and a community that understands the demands of working in SEEPZ, MIDC, or Powai.\n\nLiveinn is not a hostel or a rented flat sub-let by an individual owner. It is a professionally managed male PG in Andheri East with dedicated housekeeping, maintenance staff, biometric entry and a no-visitor policy that protects the privacy and security of every resident.\n\nLocated on Saki Vihar Road — 8 minutes from SEEPZ Gate 3, 10 minutes from Chakala (JB Nagar) Metro, and a 5-minute walk from L&T Gate 7 — it is the most strategically placed male paying guest in the Andheri East–Powai corridor.",
        bullets: [
          "Biometric entry — residents only. No guests or visitors allowed inside.",
          "100% corporate male residents from L&T, TCS, Accenture, Nomura and SEEPZ companies.",
          "Corporate-friendly timings. Late office returns understood and respected.",
          "Zero brokerage, transparent pricing. You book directly with the owner.",
        ],
      },
      {
        heading: "Boys PG in Andheri East — What the House Rules Look Like",
        body: "A genuine boys PG in Andheri East is different from simply finding a flat with male flatmates on OLX. At Liveinn, the house rules are built around the reality of corporate professional life: flexible entry/exit timing, a strict no-visitor policy, mandatory notice period of 30 days, and a transparent electricity billing policy (metered separately from rent, settled by the 2nd of each month).\n\nAll complaints are escalated via email to liveinnapartments@gmail.com and resolved within 24 hours. Deposits are cleared within 7 working days of a clean exit, subject to the notice period being served and electricity bills being cleared.",
      },
      {
        heading: "Bachelor PG in Andheri East — Ideal for First-Time Mumbai Professionals",
        body: "Many professionals relocating to Mumbai for their first job search specifically for a bachelor PG in Andheri East — a safe, managed, male-only environment where they don't have to deal with the complexity of setting up a flat, paying broker fees, furnishing a room, or managing multiple utility accounts. Liveinn is purpose-built for this: move-in ready from day one, with WiFi already active, housekeeping in place, and a community of similar-age working professionals.",
      },
      {
        heading: "Gents PG Near Chakala Metro Andheri East",
        body: "The Chakala (JB Nagar) Metro Station on the Aqua Line connects Andheri East directly to Versova (west) and Ghatkopar (east), and via interchange to the rest of the Mumbai Metro network. For professionals working in Marol, MIDC, or Andheri–Kurla Road, a gents PG near Chakala Metro Andheri East eliminates the need for daily cab or auto commutes. Liveinn is 10 minutes from Chakala Metro and 6 minutes from Saki Naka Metro.",
      },
    ],
    faqs: [
      {
        question: "Is Liveinn a boys-only or male PG in Andheri East?",
        answer:
          "Yes, exclusively male. All residents are working male professionals or corporate executives. Biometric entry, CCTV and corporate house rules ensure a disciplined, secure environment.",
      },
      {
        question: "What is the rent for a male PG in Andheri East?",
        answer:
          "Triple sharing (Non-AC): ₹10,000/month. Double sharing (AC): ₹13,000/month. Single occupancy (AC): ₹18,000/month. All inclusive of WiFi, housekeeping, power backup and security. Zero brokerage.",
      },
      {
        question: "Is there a zero brokerage boys PG in Andheri East?",
        answer:
          "Yes. Liveinn is 100% zero brokerage. No agent fees, no hidden charges, no registration fees. 2-month refundable security deposit only.",
      },
      {
        question: "What makes a male PG better than a mixed PG in Andheri East?",
        answer:
          "A male-only PG has rules and an atmosphere designed for working men — fewer disruptions, a professional peer community, and flexible corporate timing. Mixed PGs often require stricter general rules that can be inconvenient for men working late shifts.",
      },
      {
        question: "How far is the male PG from SEEPZ, MIDC and Chakala Metro?",
        answer:
          "SEEPZ Gate 3: 8 minutes. Chakala (JB Nagar) Metro (Aqua Line): 10 minutes. Saki Naka Metro: 6 minutes. L&T Gate 7: 5-minute walk.",
      },
      {
        question: "Does Liveinn allow guests or visitors?",
        answer:
          "No. A strict no-visitor policy is enforced. Guests are not permitted inside the property. This protects the security and privacy of all residents.",
      },
    ],
    related: [
      { href: "/pg-in-andheri-east", label: "PG in Andheri East" },
      { href: "/pg-in-powai", label: "PG in Powai" },
      { href: "/pg-near-lt-powai", label: "Corporate PG near L&T" },
      { href: "/pg-near-seepz", label: "PG near SEEPZ Mumbai" },
    ],
  },
  {
    slug: "corporate-pg-mumbai",
    title: "Corporate PG in Mumbai",
    metaTitle: "Corporate PG in Mumbai | Powai & Andheri East | Zero Brokerage | Liveinn",
    metaDescription:
      "Professionally managed corporate paying guest in Powai & Andheri East. Near L&T, TCS, SEEPZ, MIDC & Hiranandani. AC rooms, WiFi, meals & 24/7 security from ₹10,000/month.",
    eyebrow: "Professional • Managed • Zero Brokerage",
    headline: "Corporate PG in Mumbai",
    headlineAccent: "Powai & Andheri East — Best Location for Working Professionals",
    intro:
      "Professionally managed corporate paying guest in Powai & Andheri East. Near L&T, TCS, SEEPZ, MIDC & Hiranandani. AC rooms, WiFi, meals & 24/7 security from ₹10,000/month.",
    sections: [
      {
        heading: "What Makes a Corporate PG Different from a Regular PG?",
        body: "A corporate PG is built for working professionals — not a random mix of students and temporary workers.",
        bullets: [
          "Professional resident community from companies like L&T, TCS, Accenture and Nomura.",
          "Enterprise-grade security: biometric entry, 24/7 CCTV, no-visitor policy.",
          "Professional management with dedicated housekeeping, maintenance, and owner-direct contact.",
        ],
      },
      {
        heading: "Why Powai & Andheri East for a Corporate PG in Mumbai?",
        body: "Mumbai's corporate paying guest market is concentrated in three clusters: BKC (Bandra-Kurla Complex), Lower Parel, and Powai–Andheri East. Of these, Powai and Andheri East offer the best value proposition for a corporate PG: lower rents than BKC, larger rooms than Lower Parel, and direct walking or short-auto access to some of Mumbai's largest employers — L&T, TCS, SEEPZ, MIDC, Hiranandani Business Park and Cognizant.\n\nThe Aqua Line metro (Versova–Ghatkopar) running through Andheri East also provides fast connectivity to the rest of the city — making Powai–Andheri East the most strategically located zone for a corporate PG in Mumbai.",
        bullets: [
          "L&T (Gate 7 — 5 min walk)",
          "TCS Powai & TCS Saki Naka",
          "Nomura, Powai",
          "Accenture, Cognizant, KPMG",
          "SEEPZ — 1,500+ companies",
          "MIDC Andheri East industrial cluster",
          "Deloitte, Capgemini, J.P. Morgan",
          "IIT Bombay & NITIE",
        ],
      },
    ],
    faqs: [
      {
        question: "What is a corporate PG in Mumbai?",
        answer:
          "A corporate PG (paying guest) in Mumbai is a professionally managed shared accommodation specifically designed for working professionals and corporate employees — with amenities, security and management standards suited to corporate lifestyles rather than student hostels.",
      },
      {
        question: "Which is the best corporate PG in Mumbai near Powai and Andheri East?",
        answer:
          "Liveinn is one of the best-rated corporate PGs in the Powai–Andheri East corridor, with 4.7/5 rating from 187+ residents. Located on Saki Vihar Road, it is within easy reach of L&T, TCS, SEEPZ, MIDC, Hiranandani Business Park and Chakala Metro.",
      },
      {
        question: "What amenities should a corporate PG in Mumbai have?",
        answer:
          "A corporate PG should provide: high-speed WiFi, air conditioning, daily housekeeping, 24/7 biometric and CCTV security, power backup, RO water, laundry, optional meals, and a community of professional residents — all of which Liveinn provides.",
      },
      {
        question: "What is the rent for a corporate PG in Mumbai?",
        answer:
          "Liveinn's corporate PG in Powai & Andheri East starts at ₹10,000/month for triple sharing, ₹13,000 for double sharing (AC) and ₹18,000 for single occupancy (AC). Zero brokerage.",
      },
      {
        question: "Is Liveinn a corporate PG or a regular hostel?",
        answer:
          "Liveinn is a professionally managed corporate paying guest accommodation — not a hostel. All residents are working professionals or corporate executives. The environment, rules and management are calibrated for corporate lifestyles.",
      },
    ],
    related: [
      { href: "/pg-in-andheri-east", label: "PG in Andheri East" },
      { href: "/male-pg-andheri-east", label: "Male PG Andheri East" },
      { href: "/pg-in-powai", label: "PG in Powai" },
      { href: "/pg-near-lt-powai", label: "PG near L&T Powai" },
    ],
  },
  {
    slug: "pg-near-lt-powai",
    title: "PG Near L&T Powai",
    metaTitle: "PG Near L&T Powai Gate 7 | 5-Min Walk, Zero Brokerage | Liveinn",
    metaDescription:
      "The closest professionally managed PG to L&T Gate 7, Powai. Located at Solaris 2 on Saki Vihar Road — same street, 5-minute walk. AC rooms, WiFi, housekeeping from ₹10,000/month.",
    eyebrow: "5-Min Walk to L&T Gate 7 • Zero Brokerage",
    headline: "PG Near L&T Powai Gate 7",
    headlineAccent: "Closest Paying Guest on Saki Vihar Road — Walk to Work Every Day",
    intro:
      "The closest professionally managed PG to L&T Gate 7, Powai. Located at Solaris 2 on Saki Vihar Road — same street, 5-minute walk. AC rooms, WiFi, housekeeping from ₹10,000/month.",
    sections: [
      {
        heading: "PG on Saki Vihar Road — Walking Distance from L&T Gate 7",
        body: "L&T's main campus in Powai is accessed via Gate 7 on Saki Vihar Road. Thousands of engineers, project managers, HR staff, and contractors enter and exit through this gate daily. For an L&T employee, finding a PG near L&T Gate 7 Powai within walking distance is the single most important factor in accommodation choice — it eliminates commute costs, commute time, and the unpredictability of Mumbai traffic entirely.\n\nLiveinn is at 312 Solaris 2, Saki Vihar Road — the same road as L&T Gate 7, approximately 400 metres away. Walk time is under 5 minutes. There is no auto, no metro, no cab required.",
        bullets: [
          "5-minute walk to L&T Gate 7 — no transport costs",
          "Zero brokerage — no broker fees on joining",
          "Corporate community — co-residents from L&T, TCS, Nomura",
          "Flexible 1–3 month stays for project deployments",
          "Optional meals — no need to step out for food",
        ],
      },
    ],
    faqs: [
      {
        question: "How far is Liveinn PG from L&T Gate 7 Powai?",
        answer:
          "Liveinn is located at 312 Solaris 2, Saki Vihar Road — a 5-minute walk from L&T Gate 7, Powai. It is the closest professionally managed PG to L&T on this road.",
      },
      {
        question: "Is there a zero brokerage PG near L&T Powai?",
        answer:
          "Yes. Liveinn is 100% zero brokerage — no agent fees, no hidden charges. Deposit is 2 months, fully refundable.",
      },
      {
        question: "What is the rent for a PG near L&T Gate 7 Powai?",
        answer:
          "Triple sharing from ₹10,000/month, double sharing (AC) from ₹13,000/month, single occupancy (AC) from ₹18,000/month. All inclusive of WiFi, housekeeping, power backup.",
      },
      {
        question: "Which L&T campus is closest to Liveinn PG?",
        answer:
          "L&T Gate 7 on Saki Vihar Road, Powai is a 5-minute walk. L&T's ECC headquarters and various project offices in Powai are within a 7–10 minute auto ride.",
      },
      {
        question: "Is food available at the PG near L&T Powai?",
        answer:
          "Yes. Optional home-style veg and non-veg meals at nominal charges. Shared kitchen access also available.",
      },
    ],
    related: [
      { href: "/pg-in-powai", label: "PG in Powai" },
      { href: "/pg-in-andheri-east", label: "PG in Andheri East" },
      { href: "/pg-near-hiranandani", label: "PG near Hiranandani" },
      { href: "/pg-near-seepz", label: "PG near SEEPZ" },
    ],
  },
  {
    slug: "pg-near-seepz",
    title: "PG Near SEEPZ",
    metaTitle: "PG Near SEEPZ Andheri East | 8 Min from Gate 3, Zero Brokerage | Liveinn",
    metaDescription:
      "Professionally managed PG near SEEPZ Gate 3, Andheri East — 8 minutes by auto. Zero brokerage, AC rooms, WiFi, housekeeping from ₹10,000/month. 24/7 biometric security for shift workers.",
    eyebrow: "8 Min from SEEPZ Gate 3 • Zero Brokerage",
    headline: "PG Near SEEPZ Andheri East",
    headlineAccent: "Closest Paying Guest to SEEPZ Gate 3 — For IT & ITES Professionals",
    intro:
      "Professionally managed PG near SEEPZ Gate 3, Andheri East — 8 minutes by auto. Zero brokerage, AC rooms, WiFi, housekeeping from ₹10,000/month. 24/7 biometric security for shift workers.",
    sections: [
      {
        heading: "PG Near SEEPZ Andheri East — 8 Minutes from Gate 3",
        body: "SEEPZ — Santacruz Electronic Export Processing Zone — is one of India's largest EPZs, housing 1,500+ IT and electronics companies including major ITES, software services and back-office operations. With over 50,000 employees working in shifts, demand for a reliable PG near SEEPZ Andheri East is consistently high.\n\nLiveinn on Saki Vihar Road is one of the closest professionally managed PGs to SEEPZ Gate 3 — approximately 8 minutes by auto through the MIDC-Chakala corridor. The Saki Naka Metro Station (Aqua Line) is 6 minutes from Liveinn and provides a fast connection from SEEPZ workers commuting from Ghatkopar or Versova.\n\nFor SEEPZ professionals working early-morning or late-night shifts, the 24/7 biometric access and CCTV at Liveinn provides security at any hour — a key differentiator from unmanaged flat-shares.",
      },
    ],
    faqs: [
      {
        question: "How far is the Liveinn PG from SEEPZ Gate 3?",
        answer:
          "Liveinn is on Saki Vihar Road, approximately 8 minutes by auto from SEEPZ Gate 3, Andheri East. It is one of the closest professionally managed PGs to SEEPZ in Mumbai.",
      },
      {
        question: "What is the rent for a PG near SEEPZ Andheri East?",
        answer:
          "At Liveinn: triple sharing from ₹10,000/month, double sharing (AC) from ₹13,000/month, single occupancy (AC) from ₹18,000/month. Zero brokerage, 2-month refundable deposit.",
      },
      {
        question: "Is there a zero brokerage PG near SEEPZ Mumbai?",
        answer: "Yes. Liveinn is 100% zero brokerage with no agent fees or hidden charges.",
      },
      {
        question: "Which metro station is nearest to SEEPZ and the Liveinn PG?",
        answer:
          "Saki Naka Metro Station (Aqua Line) is the closest metro to both SEEPZ and Liveinn — approximately 6 minutes from Liveinn by auto.",
      },
      {
        question: "Is food available at the PG near SEEPZ?",
        answer: "Yes. Optional home-style meals and shared kitchen access are available at Liveinn.",
      },
    ],
    related: [
      { href: "/pg-in-andheri-east", label: "PG in Andheri East" },
      { href: "/male-pg-andheri-east", label: "Male PG Andheri East" },
      { href: "/pg-near-lt-powai", label: "PG near L&T Powai" },
      { href: "/pg-near-hiranandani", label: "PG near Hiranandani" },
    ],
  },
  {
    slug: "pg-near-hiranandani",
    title: "PG Near Hiranandani Powai",
    metaTitle: "PG Near Hiranandani Gardens Powai | 7 Min, Zero Brokerage | Liveinn",
    metaDescription:
      "Professional PG near Hiranandani Gardens and Business Park Powai. 7 minutes from Nomura, Deloitte, CRISIL and TCS. Zero brokerage AC rooms from ₹10,000/month.",
    eyebrow: "7 Min from Hiranandani Business Park • Zero Brokerage",
    headline: "PG Near Hiranandani Powai",
    headlineAccent: "Paying Guest Near Nomura, Deloitte & CRISIL in Hiranandani Business Park",
    intro:
      "Professional PG near Hiranandani Gardens and Business Park Powai. 7 minutes from Nomura, Deloitte, CRISIL and TCS. Zero brokerage AC rooms from ₹10,000/month.",
    sections: [
      {
        heading: "PG Near Hiranandani Powai — 7 Minutes from the Business Park",
        body: "Hiranandani Gardens is Powai's landmark township — a planned residential and commercial development with its own retail, dining and recreational ecosystem. Hiranandani Business Park (also called Kensington SEZ) adjacent to it houses Nomura's India headquarters, Deloitte, CRISIL, Bayer, TCS and dozens more. For professionals working here, a PG near Hiranandani Powai within 10 minutes is the most practical accommodation choice.\n\nLiveinn on Saki Vihar Road is 7 minutes from Hiranandani by auto — close enough to commute by auto daily at a cost of ₹50–₹80, saving ₹2,000–₹3,000/month compared to a flat in Hiranandani itself (where rents start at ₹40,000+ for a 1BHK).",
      },
    ],
    faqs: [
      {
        question: "How far is Liveinn PG from Hiranandani Gardens Powai?",
        answer:
          "Liveinn is on Saki Vihar Road, approximately 7 minutes by auto from Hiranandani Gardens and Hiranandani Business Park, Powai.",
      },
      {
        question: "Is there a PG near Nomura and Deloitte in Hiranandani Powai?",
        answer:
          "Yes. Liveinn is 7 minutes from Hiranandani Business Park (Kensington SEZ) where Nomura, Deloitte, CRISIL and other major firms operate. Zero brokerage, AC rooms from ₹13,000/month.",
      },
      {
        question: "What is the rent for a PG near Hiranandani Powai?",
        answer:
          "At Liveinn: triple sharing ₹10,000/month, double sharing (AC) ₹13,000/month, single occupancy (AC) ₹18,000/month. Zero brokerage, 2-month refundable deposit.",
      },
      {
        question: "Which metro is closest to Hiranandani Powai and Liveinn?",
        answer:
          "Saki Naka Metro Station (Aqua Line) is approximately 6 minutes from Liveinn and is the closest metro to the Powai–Hiranandani belt.",
      },
    ],
    related: [
      { href: "/pg-in-powai", label: "PG in Powai" },
      { href: "/pg-near-lt-powai", label: "PG near L&T Powai" },
      { href: "/pg-near-seepz", label: "PG near SEEPZ" },
      { href: "/pg-near-iit-bombay", label: "PG near IIT Bombay" },
    ],
  },
  {
    slug: "pg-near-tcs-powai",
    title: "PG Near TCS Powai",
    metaTitle: "PG Near TCS Powai & TCS Saki Naka | Zero Brokerage | Liveinn",
    metaDescription:
      "Professionally managed PG near TCS Powai and TCS Saki Naka on Saki Vihar Road. Zero brokerage, AC rooms from ₹10,000/month. Flexible stays from 1 month — ideal for TCS new joiners and project transfers.",
    eyebrow: "8 Min from TCS Powai • 7 Min from TCS Saki Naka • Zero Brokerage",
    headline: "PG Near TCS Powai & TCS Saki Naka",
    headlineAccent: "Zero Brokerage Paying Guest for TCS Employees — New Joiners & Project Deployments Welcome",
    intro:
      "Professionally managed PG near TCS Powai and TCS Saki Naka on Saki Vihar Road. Zero brokerage, AC rooms from ₹10,000/month. Flexible stays from 1 month — ideal for TCS new joiners and project transfers.",
    sections: [
      {
        heading: "PG Near TCS Powai & TCS Saki Naka",
        body: "TCS (Tata Consultancy Services) has two major campuses in the Powai–Andheri East corridor: the TCS Powai campus near Hiranandani and the TCS Saki Naka campus on Andheri–Kurla Road. Together they employ tens of thousands of IT professionals, making TCS one of the single largest sources of PG demand in this part of Mumbai.\n\nFor TCS employees — particularly new joiners, campus hires relocating to Mumbai, and professionals on inter-city project transfers — finding a reliable, professionally managed PG near TCS Powai without broker interference is a top priority. Liveinn fulfils this exactly: zero brokerage, move-in ready, and within 8–10 minutes of both TCS campuses.\n\nLiveinn's location on Saki Vihar Road also puts residents within walking distance of L&T Gate 7 and 6 minutes from Saki Naka Metro — so even on days when you need to travel to TCS's other locations or to a client site, the connectivity is seamless.",
        bullets: [
          "8–10 min from TCS Powai, 7 min from TCS Saki Naka",
          "Zero brokerage — no agent fees on joining",
          "Flexible 1-month minimum — no long lock-ins for project deployments",
          "Corporate community — co-residents from TCS, L&T, Nomura, Accenture",
          "WFH-ready WiFi — enterprise-grade, not shared consumer broadband",
        ],
      },
      {
        heading: "New TCS Joiner? Here's What to Expect",
        body: "TCS typically onboards thousands of fresh graduates and lateral hires across its Powai and Saki Naka campuses each year. Most new joiners arrive in Mumbai with limited knowledge of the city and need accommodation sorted within days of receiving their joining letter. The standard advice from seniors and HR is to look for a PG within 10–15 minutes of the campus to avoid Mumbai's notoriously unpredictable traffic.\n\nLiveinn is specifically suited to TCS new joiners because of its zero brokerage model (no upfront broker fees on top of deposit), flexible minimum stay (no forced 11-month agreements), and a community of existing TCS, L&T, Nomura and SEEPZ professionals who can give you a real sense of Powai life before you even move in.",
      },
      {
        heading: "TCS on Project Deployment? Short-Term PG Available",
        body: "TCS project deployments to Mumbai — particularly to L&T, Nomura and other Powai clients — are common and typically range from 3 to 12 months. Liveinn accepts stays from 1 month with a simple 30-day notice period, making it ideal for consultants who need flexibility without sacrificing quality of accommodation.",
      },
    ],
    faqs: [
      {
        question: "How far is Liveinn PG from TCS Powai?",
        answer:
          "Liveinn is on Saki Vihar Road, approximately 8–10 minutes by auto from TCS's Powai campus. TCS Saki Naka is approximately 7 minutes away. Both campuses are well within the daily auto/cab commute range from Liveinn.",
      },
      {
        question: "Is there a zero brokerage PG near TCS Powai and TCS Saki Naka?",
        answer:
          "Yes. Liveinn is 100% zero brokerage — no agent fees, no hidden charges. You pay only the monthly rent and a 2-month refundable security deposit.",
      },
      {
        question: "What is the rent for a PG near TCS Powai?",
        answer:
          "At Liveinn: triple sharing (Non-AC) starts at ₹10,000/month, double sharing (AC) at ₹13,000/month, and single occupancy (AC) at ₹18,000/month. All inclusive of WiFi, housekeeping, power backup and security.",
      },
      {
        question: "Does Liveinn allow TCS employees on short-term or project deployments?",
        answer:
          "Yes. Flexible stays from 1 month onwards are available, ideal for TCS employees on project deployments, campus transfers or new joinees relocating to Mumbai. Long-term residents receive preferential pricing.",
      },
      {
        question: "Which metro station is closest to TCS Powai and the Liveinn PG?",
        answer:
          "Saki Naka Metro Station (Aqua Line) is approximately 6 minutes from Liveinn and provides a fast connection to Ghatkopar and the rest of Mumbai. Chakala (JB Nagar) Metro is 10 minutes.",
      },
      {
        question: "Is food available at the PG near TCS Powai?",
        answer:
          "Yes. Optional home-style vegetarian and non-vegetarian meals are available at nominal charges. Shared modular kitchen access is also available for self-cooking.",
      },
      {
        question: "What other companies are near the Liveinn PG besides TCS?",
        answer:
          "L&T (5 min walk), Nomura Powai (7 min), Accenture, Cognizant, KPMG, Deloitte, Capgemini, J.P. Morgan, SEEPZ companies and hundreds of MIDC Andheri East offices are all within easy commute distance.",
      },
    ],
    related: [
      { href: "/pg-in-powai", label: "PG in Powai" },
      { href: "/pg-near-lt-powai", label: "PG near L&T" },
      { href: "/pg-near-hiranandani", label: "PG near Hiranandani" },
      { href: "/corporate-pg-mumbai", label: "Corporate PG Mumbai" },
    ],
  },
  {
    slug: "pg-near-iit-bombay",
    title: "PG Near IIT Bombay",
    metaTitle: "PG Near IIT Bombay Powai | 12 Min, Zero Brokerage | Liveinn",
    metaDescription:
      "Professionally managed PG near IIT Bombay, Powai — 12 minutes by auto. Flexible 1–3 month stays for academics, MBA interns and corporate training participants. AC rooms from ₹10,000/month.",
    eyebrow: "12 Min from IIT Bombay Main Gate • Zero Brokerage",
    headline: "PG Near IIT Bombay Powai",
    headlineAccent: "Professional Paying Guest for Researchers, Interns & Corporate Trainees",
    intro:
      "Professionally managed PG near IIT Bombay, Powai — 12 minutes by auto. Flexible 1–3 month stays for academics, MBA interns and corporate training participants. AC rooms from ₹10,000/month.",
    sections: [
      {
        heading: "PG Near IIT Bombay — For Professionals, Researchers & Interns",
        body: "IIT Bombay's Powai campus is one of India's premier research and academic institutions. Beyond its student community, the campus regularly hosts visiting professors, corporate training programmes (notably through SJMSOM and the continuing education programme), industry–academia collaboration projects, and short-term researchers.\n\nFor these professionals, a PG near IIT Bombay that is professionally managed — rather than a student hostel — is the preferred option. Liveinn is 12 minutes from IIT Bombay's main gate by auto from Saki Vihar Road, and offers flexible 1–3 month stays specifically suited to the typical duration of academic engagements.\n\nLiveinn also serves MBA students on summer placements and internships with L&T, TCS, Nomura and other Powai-based companies — the dual proximity to IIT Bombay and major corporate campuses is a unique advantage of this location.",
      },
    ],
    faqs: [
      {
        question: "How far is Liveinn PG from IIT Bombay?",
        answer:
          "Liveinn is approximately 12 minutes from IIT Bombay's main gate by auto from Saki Vihar Road.",
      },
      {
        question: "Is there a PG near IIT Bombay for working professionals (not students)?",
        answer:
          "Yes. Liveinn is a professionally managed male PG suited for visiting researchers, corporate trainers, MBA interns and professionals attending programmes at or near IIT Bombay.",
      },
      {
        question: "Does Liveinn offer short-term PG stays near IIT Bombay?",
        answer:
          "Yes. Flexible stays from 1 month onwards are available — ideal for semester internships, research stints, and corporate training programmes tied to IIT Bombay.",
      },
      {
        question: "What is the rent for a PG near IIT Bombay?",
        answer:
          "At Liveinn: triple sharing ₹10,000/month, double sharing (AC) ₹13,000/month, single occupancy (AC) ₹18,000/month. Zero brokerage.",
      },
    ],
    related: [
      { href: "/pg-in-powai", label: "PG in Powai" },
      { href: "/pg-near-lt-powai", label: "PG near L&T Powai" },
      { href: "/pg-near-hiranandani", label: "PG near Hiranandani" },
      { href: "/pg-near-seepz", label: "PG near SEEPZ" },
    ],
  },
  {
    slug: "pg-near-metro-andheri-east",
    title: "PG Near Metro Andheri East",
    metaTitle: "PG Near Metro Station Andheri East | Chakala, Saki Naka & Marol Naka | Liveinn",
    metaDescription:
      "Zero-brokerage PG near four Aqua Line metro stations in Andheri East. Saki Naka Metro 6 min, Chakala (JB Nagar) & Marol Naka Metro 10 min. AC rooms, WiFi, housekeeping from ₹10,000/month.",
    eyebrow: "Saki Naka Metro 6 Min • Chakala Metro 10 Min • Zero Brokerage",
    headline: "PG Near Metro Station Andheri East",
    headlineAccent: "Closest Paying Guest to Chakala, Saki Naka & Marol Naka Metro on the Aqua Line",
    intro:
      "Zero-brokerage PG near four Aqua Line metro stations in Andheri East. Saki Naka Metro 6 min, Chakala (JB Nagar) & Marol Naka Metro 10 min. AC rooms, WiFi, housekeeping from ₹10,000/month.",
    sections: [
      {
        heading: "Four Aqua Line Metro Stations Within 12 Minutes",
        body: "Mumbai's Aqua Line (Metro Line 1) running from Versova to Ghatkopar passes through the heart of Andheri East — through Chakala (JB Nagar), Marol Naka, and Saki Naka stations. For working professionals commuting to MIDC, SEEPZ, Andheri–Kurla Road, Ghatkopar or BKC, living in a PG near a metro station in Andheri East is the single most impactful factor in reducing daily commute time.\n\nLiveinn on Saki Vihar Road sits within the catchment of four Aqua Line stations — Saki Naka (6 min), Chakala JB Nagar (10 min), Marol Naka (10 min), and Airport Road (12 min) — giving residents more metro flexibility than virtually any other PG in the corridor. The closest, Saki Naka, is a 6-minute auto ride and a ₹40–₹60 fare.\n\nFor professionals working shifts or late hours, metro connectivity also means a safer commute home — avoiding cab surge pricing at 11 PM or midnight is a genuine quality-of-life benefit for SEEPZ and MIDC workers.",
        bullets: [
          "Saki Naka Metro (Aqua Line) — ~6 min by auto. Closest metro to Liveinn.",
          "Chakala (JB Nagar) Metro — ~10 min. Near MIDC and Andheri–Kurla Road.",
          "Marol Naka Metro — ~10 min. MIDC, Marol IT Park, airport-adjacent offices.",
          "Airport Road Metro — ~12 min. Near Mumbai International Airport T1.",
        ],
      },
      {
        heading: "PG Near Chakala Metro Andheri East — Best Option for MIDC & JB Nagar Professionals",
        body: "Chakala (JB Nagar) Metro is the station serving the Andheri–Kurla Road and MIDC cluster. Professionals working in JB Nagar commercial offices, MIDC-adjacent businesses, or at companies along Andheri–Kurla Road find this station the most useful daily touchpoint. A PG near Chakala Metro Andheri East eliminates the need for a vehicle and the resulting traffic stress on the Western Express Highway corridor.",
      },
      {
        heading: "PG Near Saki Naka Metro — Closest Metro to SEEPZ & Saki Vihar Road",
        body: "Saki Naka Metro is the closest Aqua Line station to both SEEPZ and the Liveinn property. SEEPZ professionals, especially those working rotating shifts, particularly value having a PG near Saki Naka Metro that is safe, professionally managed, and walkable to the station in under 10 minutes.",
      },
      {
        heading: "PG Near Marol Naka Metro — For IT Park & Airport-Adjacent Offices",
        body: "Marol Naka Metro serves the Marol IT Park belt — a cluster of mid-size IT and ITES companies. For professionals commuting daily to Marol, a PG 10 minutes from the station with metro connectivity means the entire daily commute is under 20 minutes end-to-end — a rare proposition in Mumbai.",
      },
    ],
    faqs: [
      {
        question: "Which metro stations are near the Liveinn PG in Andheri East?",
        answer:
          "Liveinn on Saki Vihar Road is close to four Aqua Line metro stations: Saki Naka Metro (~6 min), Chakala (JB Nagar) Metro (~10 min), Marol Naka Metro (~10 min), and Airport Road Metro (~12 min). This gives residents fast metro access across the entire Versova–Ghatkopar corridor.",
      },
      {
        question: "How far is Liveinn from Chakala (JB Nagar) Metro Station?",
        answer:
          "Liveinn is approximately 10 minutes by auto from Chakala (JB Nagar) Metro Station on the Aqua Line (Metro Line 1). This station connects directly to Versova in the west and Ghatkopar in the east, with interchange options to the rest of the Mumbai Metro network.",
      },
      {
        question: "How far is Liveinn from Saki Naka Metro Station?",
        answer:
          "Saki Naka Metro Station is approximately 6 minutes by auto from Liveinn — it is the closest metro station to the property. It is on the Aqua Line between Marol Naka and Chakala stations.",
      },
      {
        question: "Is there a PG near JB Nagar Metro Andheri East with zero brokerage?",
        answer:
          "Yes. Liveinn is 100% zero brokerage — 10 minutes from JB Nagar (Chakala) Metro. No agent fees, no hidden charges. Monthly rent from ₹10,000 with 2-month refundable deposit.",
      },
      {
        question: "Is there a PG near Marol Naka Metro?",
        answer:
          "Yes. Marol Naka Metro Station is approximately 10 minutes from Liveinn. Marol Naka is a busy commercial area close to MIDC, SEEPZ and the airport, making Liveinn a practical base for professionals working in this zone.",
      },
      {
        question: "What is the rent for a PG near Chakala Metro Andheri East?",
        answer:
          "At Liveinn: triple sharing (Non-AC) from ₹10,000/month, double sharing (AC) from ₹13,000/month, single occupancy (AC) from ₹18,000/month. Zero brokerage. All inclusive of WiFi, housekeeping, power backup.",
      },
      {
        question: "Which Aqua Line metro stations can I access easily from the Liveinn PG?",
        answer:
          "From Liveinn, you can reach Saki Naka (6 min), Marol Naka (10 min), Chakala JB Nagar (10 min), and Airport Road (12 min) metro stations. These give you access to the full Versova–Ghatkopar Aqua Line corridor covering western and eastern Mumbai.",
      },
    ],
    related: [
      { href: "/pg-in-andheri-east", label: "PG in Andheri East" },
      { href: "/pg-near-seepz", label: "PG near SEEPZ" },
      { href: "/male-pg-andheri-east", label: "Male PG Andheri East" },
      { href: "/pg-in-powai", label: "PG in Powai" },
    ],
  },
];

export function getLanding(slug: string) {
  return LANDING_PAGES.find((p) => p.slug === slug);
}

export const HOME_SEO_BLOCKS = {
  whyBest: {
    heading: "Why Liveinn is the Best Corporate PG in Powai & Andheri East",
    paragraphs: [
      "Location is the most important factor when choosing a PG in Andheri East or paying guest in Powai. Liveinn is on Saki Vihar Road. It is a 5-minute walk from L&T Gate 7. It is also 8 minutes from SEEPZ Gate 3 and 6 minutes from Saki Naka Metro. Because of this, your daily commute is near zero. That is why professionals from L&T, TCS, Nomura and SEEPZ choose Liveinn first.",
      "Liveinn is not a hostel. It is a professionally managed paying guest accommodation built for corporate employees. We offer three room types. Single occupancy rooms give you full privacy. Double sharing rooms are affordable and popular. Triple sharing rooms are the best value option. In addition, there is zero brokerage and no hidden charges.",
    ],
  },
  landmarks: [
    "PG near L&T Gate 7, Powai (5 minutes walking distance)",
    "PG near Hiranandani Gardens, Powai",
    "PG near IIT Bombay, Powai",
    "PG near Nomura Powai",
    "PG near TCS Powai & TCS Saki Naka",
    "PG near SEEPZ Gate 3 & MIDC Andheri East",
    "PG near Chakala Metro Station (Aqua Line)",
    "PG near Saki Naka Metro Station",
    "PG near JB Nagar Metro",
    "PG near Marol Naka Metro",
    "PG near Chandivali & Powai Plaza",
    "PG near Western Express Highway",
    "PG near Mumbai International Airport (T1 & T2)",
    "PG near Andheri Railway Station (8 min drive)",
  ],
  who: [
    "Working professionals at L&T, TCS, Accenture, Cognizant, Nomura, Deloitte, KPMG, Capgemini, J.P. Morgan and nearby IT & finance companies",
    "Corporate executives relocating to Mumbai for jobs in Powai, BKC, or Andheri",
    "Interns and MBA trainees at SEEPZ, IIT Bombay and corporate parks",
    "Employees searching for a boys PG in Andheri East or bachelor PG in Powai with discipline and security",
    "Professionals wanting a zero brokerage PG in Mumbai with a short-term lock-in",
    "Engineers, analysts and consultants on 3-12 month project deployments",
  ],
  roomsCopy:
    "We offer three room types. Single Sharing (Private Room) starts at ₹18,000/month with full AC. Double Sharing (Twin Room) starts at ₹13,000/month. Triple Sharing (Budget Room) starts at ₹10,000/month. Every room includes a bed, wardrobe, study table and high-speed WiFi. AC rooms also include daily housekeeping and power backup.",
  includedCopy:
    "Most PGs in Mumbai charge extra for WiFi, meals and housekeeping. Liveinn is different. Your rent includes high-speed WiFi, daily housekeeping, 24/7 power backup, CCTV security, biometric entry and RO drinking water. Optional home-style meals are also available at nominal charges. Furthermore, there is zero brokerage. The security deposit is capped at 2 months and is fully refundable.",
  locationCopy:
    "Powai and Andheri East form Mumbai's largest employment cluster outside BKC. The area hosts L&T, SEEPZ, MIDC, Hiranandani Business Park and hundreds of IT and finance offices. Additionally, four Aqua Line metro stations serve the area. Because of this connectivity, a PG here means you walk to work. You also save 2–3 hours of commute daily and ₹5,000–₹8,000 per month compared to renting a 1BHK.",
  vsCopy:
    "Liveinn offers WiFi, biometric security, daily housekeeping, AC rooms and home-style meals. All prices are fully transparent. As a result, we are rated 4.7/5 by 187+ corporate residents. We are the preferred choice over Meridian Stays, GetSetHome and CoFynd. The reason is simple — our Saki Vihar Road location, zero brokerage policy and professionally managed corporate PG environment are hard to match.",
};

export { HOME_FAQS };
