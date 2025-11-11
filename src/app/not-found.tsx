import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="max-w-3xl w-full bg-white shadow-md rounded-lg border border-slate-100 p-8 text-center">
        <div className="text-6xl">😕</div>
        <h1 className="mt-4 text-3xl font-semibold text-slate-800">
          Page not found
        </h1>
        <p className="mt-2 text-slate-600">
          The page you were looking for does not exist or has been moved. It
          might be a mistyped address or an out-of-date link.
        </p>

        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-block px-5 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Go to home
          </Link>

          <Link
            href="/contact"
            className="inline-block px-5 py-2 rounded border border-slate-200 text-slate-700 hover:bg-slate-50 transition"
          >
            Contact us
          </Link>
        </div>

        <div className="mt-6 text-sm text-slate-500">
          Quick links:{" "}
          <Link href="/tours" className="text-slate-700 underline">
            Tours
          </Link>
          ,
          <Link href="/packages" className="text-slate-700 underline">
            Packages
          </Link>
          ,
          <Link href="/gallery" className="text-slate-700 underline">
            Gallery
          </Link>
        </div>

        <p className="mt-6 text-xs text-slate-400">
          If you believe this is an error, please reach out via the contact
          page.
        </p>
      </div>
    </main>
  );
}

export const metadata = {
  title: '404 — Page not found — FirstDrip Adventures',
  description: 'The page you requested could not be found. Use the site navigation to find tours, packages, or contact us for assistance.',
  openGraph: {
    title: '404 — Page not found — FirstDrip Adventures',
    description: 'The page you requested could not be found. Use the site navigation to find tours, packages, or contact us for assistance.',
    url: 'https://firstdripadventures.vercel.app/404',
    images: [{ url: 'https://firstdripadventures.vercel.app/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: '404 — Page not found — FirstDrip Adventures',
    description: 'The page you requested could not be found. Use the site navigation to find tours, packages, or contact us for assistance.',
    images: ['https://firstdripadventures.vercel.app/og-image.jpg'],
  },
};
