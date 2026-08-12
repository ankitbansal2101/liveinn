export type FaqItem = {
  question: string;
  answer: string;
};

export const HOME_FAQS: FaqItem[] = [
  {
    question: "Which is the best PG in Powai near L&T and Hiranandani?",
    answer:
      "Liveinn Apartments is one of the best-rated corporate PGs in Powai, located on Saki Vihar Road — 5 minutes from L&T Gate 7, 7 minutes from Hiranandani Gardens and 8 minutes from SEEPZ Gate 3. It offers zero brokerage, fully furnished AC rooms, high-speed WiFi, daily housekeeping and 24/7 biometric security.",
  },
  {
    question: "What is the rent for a corporate PG in Powai and Andheri East?",
    answer:
      "PG rent in Powai and Andheri East typically ranges between ₹10,000 to ₹25,000 per month depending on room type. At Liveinn: triple sharing starts at ₹10,000, double sharing AC starts at ₹13,000, and single occupancy AC starts at ₹18,000 — all with zero brokerage and only a 2-month refundable security deposit.",
  },
  {
    question: "Is there a zero brokerage PG in Andheri East Powai?",
    answer:
      "Yes. Liveinn Apartments is a completely zero brokerage Paying Guest accommodation. There are no agent fees, no hidden charges and no registration fees — you only pay the monthly rent and a refundable 2-month security deposit.",
  },
  {
    question: "How close is Liveinn PG to SEEPZ and Chakala Metro?",
    answer:
      "Liveinn is located on Saki Vihar Road, Powai. SEEPZ Gate 3 is 8 minutes, Chakala Metro Station (Aqua Line) is 10 minutes, Saki Naka Metro is 6 minutes, and L&T Gate 7 is a 5-minute walk — making it one of the most well-connected PGs in the Powai–Andheri East corridor.",
  },
  {
    question: "What amenities are included in the PG rent?",
    answer:
      "The rent includes high-speed WiFi, air conditioning (in AC rooms), daily housekeeping, 24/7 CCTV and biometric security, power backup, RO drinking water, laundry facility, and all utilities. Optional home-style meals are available at nominal charges.",
  },
  {
    question: "Does Liveinn offer short-term PG stay in Mumbai?",
    answer:
      "Yes, Liveinn offers flexible stay options including short-term PG stays of 1-3 months, ideal for interns, trainees and consultants on project deployments. Long-term stays receive preferential rates and additional amenities.",
  },
  {
    question: "Is food available at Liveinn PG in Powai?",
    answer:
      "Yes, Liveinn offers optional home-style vegetarian and non-vegetarian meals including breakfast, lunch and dinner at nominal charges. Residents can also use the shared modular kitchen.",
  },
  {
    question: "Is Liveinn a boys PG in Andheri East?",
    answer:
      "Liveinn is a professionally managed corporate PG primarily for working male professionals and executives. With biometric entry, CCTV surveillance and corporate-friendly house rules, it is ideal for employees of L&T, TCS, Accenture, Nomura, Cognizant and nearby companies.",
  },
];

export const FULL_FAQS: { category: string; items: FaqItem[] }[] = [
  {
    category: "Pricing & Booking",
    items: [
      HOME_FAQS[1],
      {
        question: "Is Liveinn a zero brokerage PG?",
        answer:
          "Yes, 100% zero brokerage. No agent fees, no hidden charges, no registration fees. You pay only the monthly rent and a fully refundable 2-month security deposit.",
      },
      {
        question: "How do I book a room at Liveinn?",
        answer:
          "Send a WhatsApp message to +91 97026 27747 with your name, mobile and preferred room type. We confirm a visit slot within 30 minutes, 7 days a week 9 AM–9 PM. After the visit, sign a simple rental agreement and pay the first month + 2-month deposit to move in — same-day move-in is available.",
      },
      {
        question: "Does Liveinn offer short-term PG stays?",
        answer:
          "Yes. Flexible stays from 1 month onwards are available, ideal for interns, corporate trainees and project consultants. Long-term residents receive preferential pricing.",
      },
      {
        question: "What documents are required to book a PG at Liveinn?",
        answer:
          "Aadhar card, one passport-size photo, and a copy of your offer letter or employee ID. For interns, a college ID and internship letter suffice.",
      },
    ],
  },
  {
    category: "Location & Commute",
    items: [
      HOME_FAQS[0],
      HOME_FAQS[3],
      {
        question: "What is the address of Liveinn?",
        answer:
          "312, Solaris 2, Saki Vihar Road, Near L&T Gate 7, Powai, Andheri East, Mumbai 400072.",
      },
    ],
  },
  {
    category: "Amenities & Services",
    items: [
      HOME_FAQS[4],
      HOME_FAQS[6],
      {
        question: "Is there a power backup at the PG?",
        answer:
          "Yes. 24/7 power backup is included in the rent. No separate charges for generator usage.",
      },
      {
        question: "Are electricity bills included in the rent?",
        answer:
          "Utility bills (electricity) are metered separately and must be cleared by the 2nd of each month. Failure to clear bills on time attracts a penalty. All other inclusions (WiFi, housekeeping, security, RO water, laundry) are covered in the monthly rent.",
      },
    ],
  },
  {
    category: "House Rules & Policies",
    items: [
      {
        question: "Does Liveinn allow visitors or guests?",
        answer:
          "No. A strict no-visitor policy is in force. Visitors are not permitted inside the property at any time. Violation results in immediate checkout. This policy protects the security and privacy of all residents.",
      },
      {
        question: "What is the notice period at Liveinn?",
        answer:
          "A 30-day notice period must be served after the lock-in period for a smooth deposit release. Notice must be sent via email to liveinnapartments@gmail.com.",
      },
      {
        question: "How is the security deposit refunded?",
        answer:
          "Deposits are returned within 7 working days of a clean exit — subject to the 30-day notice period being served, all electricity bills being cleared, and no property damage. Unpaid utility bills will not be adjusted against the deposit.",
      },
      {
        question: "What happens if there is damage to property?",
        answer:
          "Any damage to property or goods caused by a resident will attract a penalty deducted from the security deposit. Residents are expected to keep rooms and common areas clean and damage-free.",
      },
      {
        question: "How are complaints handled?",
        answer:
          "All complaints must be raised via email to liveinnapartments@gmail.com. Liveinn commits to resolving all complaints promptly. For urgent issues, WhatsApp the number +91 97026 27747.",
      },
    ],
  },
];
