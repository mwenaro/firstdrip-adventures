import { BookingForm } from "@/components/custom/BookingForm";

export const metadata = {
  title: 'Book a Tour — FirstDrip Adventures',
  description: 'Start your booking for a safari or tour. Provide your travel details and our team will help plan your itinerary and payment options.',
  openGraph: {
    title: 'Book a Tour — FirstDrip Adventures',
    description: 'Start your booking for a safari or tour. Provide your travel details and our team will help plan your itinerary and payment options.',
    url: 'https://firstdripadventures.vercel.app/booking',
    images: [{ url: 'https://firstdripadventures.vercel.app/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Book a Tour — FirstDrip Adventures',
    description: 'Start your booking for a safari or tour. Provide your travel details and our team will help plan your itinerary and payment options.',
    images: ['https://firstdripadventures.vercel.app/og-image.jpg'],
  },
}

export default function BookingPage() {
  return (
    <div className="pt-20">
      <BookingForm destination={undefined} />
    </div>
  );
}
