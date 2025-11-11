import { TouristDestinationCard } from "@/components/custom/TouristDestinationCard";
import { kenyaTouristDestinations } from "@/data/touristDestinations";

export const metadata = {
  title: 'Destinations — FirstDrip Adventures',
  description: 'Discover top tourist destinations in Kenya including Masai Mara, Amboseli and Lake Nakuru. Find travel guides and suggested itineraries.',
  openGraph: {
    title: 'Destinations — FirstDrip Adventures',
    description: 'Discover top tourist destinations in Kenya including Masai Mara, Amboseli and Lake Nakuru. Find travel guides and suggested itineraries.',
    url: 'https://firstdripadventures.vercel.app/destinations',
    images: [{ url: 'https://firstdripadventures.vercel.app/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Destinations — FirstDrip Adventures',
    description: 'Discover top tourist destinations in Kenya including Masai Mara, Amboseli and Lake Nakuru. Find travel guides and suggested itineraries.',
    images: ['https://firstdripadventures.vercel.app/og-image.jpg'],
  },
}

export default function DestinationsPage() {
  return (
    <>
      <div className="container mx-auto p-4">
        <h1 className="text-3xl font-bold text-center mb-8">
          Kenya Tourist Destinations
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {kenyaTouristDestinations.map((destination, index) => (
            <TouristDestinationCard key={index} destination={destination} />
          ))}
        </div>
      </div>
     
    </>
  );
}
