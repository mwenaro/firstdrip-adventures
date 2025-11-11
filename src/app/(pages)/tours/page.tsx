// app/tours/page.tsx
import { TourPackages } from '@/components/packages/TourPackages';

export const metadata = {
  title: 'Tours — FirstDrip Adventures',
  description: 'Browse guided tours across Kenya and East Africa. Find safari tours, family trips and custom itineraries with experienced local guides.',
  openGraph: {
    title: 'Tours — FirstDrip Adventures',
    description: 'Browse guided tours across Kenya and East Africa. Find safari tours, family trips and custom itineraries with experienced local guides.',
    url: 'https://firstdripadventures.vercel.app/tours',
    images: [{ url: 'https://firstdripadventures.vercel.app/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tours — FirstDrip Adventures',
    description: 'Browse guided tours across Kenya and East Africa. Find safari tours, family trips and custom itineraries with experienced local guides.',
    images: ['https://firstdripadventures.vercel.app/og-image.jpg'],
  },
}

export default function ToursPage() {
  return (
    <div className='pt-24'>
      <TourPackages />
    </div>
  );
}