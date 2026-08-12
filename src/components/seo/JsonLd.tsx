import { SITE } from "@/data/site";
import { HOME_FAQS } from "@/data/faqs";
import { ROOMS } from "@/data/rooms";

export function JsonLd() {
  const localBusiness = {
    "@context": "https://schema.org",
    "@type": "LodgingBusiness",
    name: SITE.legalName,
    url: SITE.url,
    telephone: SITE.phoneDisplay,
    email: SITE.email,
    image: `${SITE.url}/images/og.jpg`,
    description: SITE.description,
    foundingDate: String(SITE.founded),
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.address.line1,
      addressLocality: "Andheri East, Mumbai",
      addressRegion: SITE.address.state,
      postalCode: SITE.address.pincode,
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 19.1197,
      longitude: 72.8697,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: SITE.rating,
      reviewCount: SITE.reviewCount,
      bestRating: 5,
    },
    priceRange: "₹10,000–₹18,000",
    amenityFeature: [
      { "@type": "LocationFeatureSpecification", name: "WiFi", value: true },
      { "@type": "LocationFeatureSpecification", name: "Air conditioning", value: true },
      { "@type": "LocationFeatureSpecification", name: "Housekeeping", value: true },
    ],
    makesOffer: ROOMS.map((room) => ({
      "@type": "Offer",
      name: room.name,
      price: room.price,
      priceCurrency: "INR",
      description: room.description,
    })),
  };

  const faq = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faq) }} />
    </>
  );
}
