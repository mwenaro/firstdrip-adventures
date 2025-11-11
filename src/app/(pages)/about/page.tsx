import React from "react";
import { LeadCapture } from "@/components/home/LeadCapture";

export const metadata = {
  title: 'About — FirstDrip Adventures',
  description: 'Learn more about FirstDrip Adventures: our mission, values and team. We create memorable safaris across Kenya.',
  openGraph: {
    title: 'About — FirstDrip Adventures',
    description: 'Learn more about FirstDrip Adventures: our mission, values and team. We create memorable safaris across Kenya.',
    url: 'https://firstdripadventures.vercel.app/about',
    images: [{ url: 'https://firstdripadventures.vercel.app/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About — FirstDrip Adventures',
    description: 'Learn more about FirstDrip Adventures: our mission, values and team. We create memorable safaris across Kenya.',
    images: ['https://firstdripadventures.vercel.app/og-image.jpg'],
  },
}

export default function AboutPage() {
  return (
    <div className="pt-24">
      <section className="bg-blue-900 text-white py-20">
        <div className="container mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold">About FirstDrip Adventures</h1>
          <p className="mt-4 max-w-3xl text-lg text-blue-100">
            We design memorable, safe and sustainable safari experiences across Kenya. From family
            safaris to mountain treks and beach escapes, our local guides and carefully curated
            partners ensure you get the best of East Africa.
          </p>
        </div>
      </section>

      <section className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl font-semibold">Our Mission</h2>
            <p className="mt-3 text-slate-700">
              To create authentic travel experiences that connect visitors with nature and local
              communities while promoting conservation and responsible tourism.
            </p>

            <h3 className="mt-6 text-lg font-medium">What we value</h3>
            <ul className="mt-3 space-y-2 text-slate-600 list-disc list-inside">
              <li>Safety and comfort for all travellers</li>
              <li>Responsible and sustainable practices</li>
              <li>Supporting local communities and guides</li>
              <li>Memorable, well-organised itineraries</li>
            </ul>
          </div>

          <div className="bg-white rounded shadow p-6">
            <h3 className="text-xl font-semibold mb-3">Join our newsletter</h3>
            <p className="text-sm text-slate-600 mb-4">Get exclusive offers, new itineraries and travel tips.</p>
            <LeadCapture />
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-12">
        <div className="container mx-auto px-6">
          <h2 className="text-2xl font-semibold">Our Team</h2>
          <p className="mt-3 text-slate-600">A small, passionate team of local guides and travel specialists.</p>

          <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'Amina - CEO', role: 'Founder & Director' },
              { name: 'Joseph - Head Guide', role: 'Lead Safari Guide' },
              { name: 'Grace - Ops', role: 'Operations Manager' },
              { name: 'Samuel - Sales', role: 'Head of Sales' },
            ].map((t) => (
              <div key={t.name} className="bg-white rounded p-4 shadow">
                <div className="h-24 w-24 bg-gray-200 rounded-full mb-3" />
                <div className="font-medium">{t.name}</div>
                <div className="text-sm text-slate-500">{t.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
