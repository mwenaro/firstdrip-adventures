import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery | FirstDrip Adventures",
  description: "Photos from our safaris and trips across East Africa. Wildlife, landscapes, and unforgettable moments.",
};

export default function GalleryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
