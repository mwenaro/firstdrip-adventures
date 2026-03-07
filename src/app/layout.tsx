import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import { FloatingWhatsAppButton } from "@/components/custom/FloatingWhatsAppButton";
import { Header } from "@/components/home/Header";
import { Footer } from "@/components/home/Footer";
import { ToastProvider } from "@/components/ui/ToastProvider";
import { StickyCTA } from "@/components/ui/StickyCTA";
import { ThemeProvider } from "next-themes";
import { NextAuthProvider } from "@/components/ui/NextAuthProvider";

const fontDisplay = Cormorant_Garamond({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const fontBody = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const fontMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "FirstDrip Adventures - Explore East Africa's Hidden Gems",
  description:
    "FirstDrip Adventures offers expertly curated safari tours, custom travel packages, and unforgettable experiences in East Africa. Plan your journey today.",
  keywords: [
    "safari",
    "East Africa",
    "travel",
    "adventures",
    "wildlife",
    "Kenya",
    "custom trips",
    "FirstDrip Adventures",
    "safari packages",
    "coastal destinations",
  ],
  authors: [{ name: "FirstDrip Adventures Team", url: "https://firstdripadventures.vercel.app" }],
  creator: "FirstDrip Adventures",
  publisher: "FirstDrip Adventures",
  robots: "index, follow",
  openGraph: {
    title: "FirstDrip Adventures - Explore East Africa's Hidden Gems",
    description:
      "Discover the best of East Africa with FirstDrip Adventures. Experience the magic of safaris, pristine beaches, and unforgettable wildlife encounters.",
    url: "https://firstdripadventures.vercel.app",
    siteName: "FirstDrip Adventures",
    images: [
      {
        url: "https://firstdripadventures.vercel.app/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "FirstDrip Adventures - Explore East Africa",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "FirstDrip Adventures - Explore East Africa's Hidden Gems",
    description:
      "Discover the best of East Africa with FirstDrip Adventures. Experience the magic of safaris, pristine beaches, and unforgettable wildlife encounters.",
    images: ["https://firstdripadventures.vercel.app/og-image.jpg"],
    site: "@firstdripadventures",
  },
  icons: {
    icon: "/firstdrip-favicons/favicon.ico",
    apple: "/firstdrip-favicons/apple-touch-icon.png",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${fontDisplay.variable} ${fontBody.variable} ${fontMono.variable} antialiased relative`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <NextAuthProvider>
            <a href="#main-content" className="skip-link">
              Skip to main content
            </a>
            <Header />
            <ToastProvider>
              <main id="main-content" className="min-h-screen w-full" tabIndex={-1}>{children}
                <FloatingWhatsAppButton />
              </main>
              <StickyCTA />
            </ToastProvider>
            <Footer />
          </NextAuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
