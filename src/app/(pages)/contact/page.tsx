import React from "react";
import { ContactSection } from "@/components/home/ContactSection";

export const metadata = {
  title: 'Contact — FirstDrip Adventures',
  description: 'Contact FirstDrip Adventures for help planning your trip, booking enquiries or general questions.',
  openGraph: {
    title: 'Contact — FirstDrip Adventures',
    description: 'Contact FirstDrip Adventures for help planning your trip, booking enquiries or general questions.',
    url: 'https://firstdripadventures.vercel.app/contact',
    images: [{ url: 'https://firstdripadventures.vercel.app/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact — FirstDrip Adventures',
    description: 'Contact FirstDrip Adventures for help planning your trip, booking enquiries or general questions.',
    images: ['https://firstdripadventures.vercel.app/og-image.jpg'],
  },
}

export default function ContactPage() {
  return (
    <div className="pt-24">
      <section className="py-12">
        <div className="container mx-auto px-6">
          <h1 className="text-3xl font-bold">Contact Us</h1>
          <p className="mt-2 text-slate-600">Have questions or need help planning your trip? Get in touch.</p>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
