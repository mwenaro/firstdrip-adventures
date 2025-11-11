export type NavItem = { href: string; label: string };

export type NavLink = {
  href: string;
  label: string;
  isCTA?: boolean;
  items?: NavItem[];
};

export const MAIN_NAV_LINKS: NavLink[] = [
  { href: "/", label: "Home" },
  {
    href: "/destinations",
    label: "Destinations",
    // items: [
    //   { href: "/destinations/mombasa", label: "Mombasa" },
    //   { href: "/destinations/nairobi", label: "Nairobi" },
    //   { href: "/destinations/mountain-tours", label: "Mountain Tours" },
    // ],
  },
  { href: "/tours", label: "Tours" },
  { href: "/packages", label: "Packages" },
  { href: "/gallery", label: "Gallery" },
  { href: "/testimonials", label: "Testimonials" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
  { href: "/booking", label: "Book Now", isCTA: true },
];
