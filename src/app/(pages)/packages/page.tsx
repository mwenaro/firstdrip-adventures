import { TourPackageList } from "@/components/packages/TourPackageList";

export const metadata = {
  title: 'Safari Packages — FirstDrip Adventures',
  description: 'Choose from curated safari packages for families, couples and adventurers. View itineraries, durations and pricing to plan your trip.',
  openGraph: {
    title: 'Safari Packages — FirstDrip Adventures',
    description: 'Choose from curated safari packages for families, couples and adventurers. View itineraries, durations and pricing to plan your trip.',
    url: 'https://firstdripadventures.vercel.app/packages',
    images: [{ url: 'https://firstdripadventures.vercel.app/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Safari Packages — FirstDrip Adventures',
    description: 'Choose from curated safari packages for families, couples and adventurers. View itineraries, durations and pricing to plan your trip.',
    images: ['https://firstdripadventures.vercel.app/og-image.jpg'],
  },
}

export default function TourPackagesPage() {
  return <div className="min-h-screen bg-gray-50 mt-16 pt-6">
    <h2 className="text-3xl font-bold text-center my-6 md:text-4xl">Safari Packages</h2>
    <TourPackageList limit={5} showMoreBtn={true} />

  </div>
}