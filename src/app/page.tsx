import { Hero } from "@/components/home/Hero";
import { Stats } from "@/components/home/Stats";
import { VirtualTourLazy } from "@/components/tour/VirtualTourLazy";
import { Rooms } from "@/components/home/Rooms";
import { LifeAtLiveinn } from "@/components/home/LifeAtLiveinn";
import { Amenities } from "@/components/home/Amenities";
import { CinematicBand } from "@/components/home/CinematicBand";
import { WhyLiveinn } from "@/components/home/WhyLiveinn";
import { Location } from "@/components/home/Location";
import { SocialProof } from "@/components/home/SocialProof";
import { Testimonials } from "@/components/home/Testimonials";
import { Faq } from "@/components/home/Faq";
import { BookVisit } from "@/components/home/BookVisit";
import { SeoContent } from "@/components/home/SeoContent";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <Stats />
      <VirtualTourLazy />
      <Rooms />
      <LifeAtLiveinn />
      <Amenities />
      <CinematicBand />
      <WhyLiveinn />
      <Location />
      <SocialProof />
      <Testimonials />
      <Faq />
      <BookVisit />
      <SeoContent />
    </main>
  );
}
