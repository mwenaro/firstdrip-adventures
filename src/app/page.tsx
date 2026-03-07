import { ContactSection } from "@/components/home/ContactSection";
import { FeaturedDestinations } from "@/components/home/FeaturedDestinations";
import { HeroSection } from "@/components/home/HeroSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { SocialProof } from "@/components/home/SocialProof";
import { Testimonials } from "@/components/home/Testimonials";
import { TourPackageList } from "@/components/packages/TourPackageList";

export default function HomePage() {
  return (
    <main className="relative bg-background">
      <HeroSection />
      <SocialProof />
      <WhyChooseUs />
      <FeaturedDestinations />
      <TourPackageList showMoreBtn />
      <Testimonials />
      <ContactSection />
    </main>
  );
}
