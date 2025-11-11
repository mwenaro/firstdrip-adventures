// app/page.tsx

import { ContactSection } from "@/components/home/ContactSection";
import { FeaturedDestinations } from "@/components/home/FeaturedDestinations";
import { HeroSection } from "@/components/home/HeroSection";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { SocialProof } from "@/components/home/SocialProof";
import { Testimonials } from "@/components/home/Testimonials";

import { TourPackageList } from "@/components/packages/TourPackageList";

export default function HomePage() {
  return (
    <div>
  <HeroSection />
  <SocialProof />
  <WhyChooseUs />
      <FeaturedDestinations />
      <section className="w-full bg-gray-50 ">
        <div className="flex items-center justify-center py-6">
          <h2 className="text-4xl font-bold text-gray-900">Tour Packages</h2>
        </div>
        <TourPackageList />
      </section>
      <Testimonials />
      <ContactSection />
    </div>
  );
}

export const metadata = {
  title: 'FirstDrip Adventures — Safaris & Tours in Kenya',
  description: 'Explore curated safari packages, tours, and destinations across Kenya. Book safaris, beach escapes and adventure trips with local guides and local expertise.',
  openGraph: {
    title: 'FirstDrip Adventures — Safaris & Tours in Kenya',
    description:
      'Explore curated safari packages, tours, and destinations across Kenya. Book safaris, beach escapes and adventure trips with local guides and local expertise.',
    url: 'https://firstdripadventures.vercel.app',
    siteName: 'FirstDrip Adventures',
    images: [
      {
        url: 'https://firstdripadventures.vercel.app/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'FirstDrip Adventures',
      },
    ],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FirstDrip Adventures — Safaris & Tours in Kenya',
    description:
      'Explore curated safari packages, tours, and destinations across Kenya. Book safaris, beach escapes and adventure trips with local guides and local expertise.',
    images: ['https://firstdripadventures.vercel.app/og-image.jpg'],
  },
};
