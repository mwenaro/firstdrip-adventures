"use client";

import { MAIN_NAV_LINKS } from "@/data/nav";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export const Header = () => {
  const pathname = usePathname(); // Get the current route
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileOpenSub, setMobileOpenSub] = useState<string | null>(null);

  return (
    <header className="bg-blue-900 text-white fixed w-full z-50 left-0 top-0">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold text-white hover:text-blue-400"
        >
          First Drip Adventures
        </Link>

        {/* Navigation Links */}
        <nav className="hidden md:flex space-x-6 items-center">
          {MAIN_NAV_LINKS.filter((link) => !link.isCTA).map((link) => {
            const isActive = pathname === link.href || pathname?.startsWith(link.href + "/");
            if (link.items && link.items.length > 0) {
              return (
                <div key={link.href} className="relative group">
                  <button className={`inline-flex items-center gap-2 hover:text-blue-400 ${isActive ? 'text-blue-300 font-semibold' : ''}`} aria-expanded={false}>
                    <span>{link.label}</span>
                    <svg className="w-3 h-3 mt-0.5" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                      <path fillRule="evenodd" d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 011.08 1.04l-4.25 4.25a.75.75 0 01-1.08 0L5.21 8.27a.75.75 0 01.02-1.06z" clipRule="evenodd" />
                    </svg>
                  </button>
                  <div className="absolute left-0 mt-2 w-48 bg-white text-slate-700 rounded shadow-lg ring-1 ring-black/5 opacity-0 group-hover:opacity-100 transform scale-95 group-hover:scale-100 transition-all origin-top">
                    <div className="p-2">
                      {link.items.map((s) => (
                        <Link key={s.href} href={s.href} className="block px-3 py-2 rounded hover:bg-slate-50">{s.label}</Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }
            return (
              <Link key={link.href} href={link.href} className={`hover:text-blue-400 ${isActive ? "text-blue-300 font-semibold" : ""}`}>
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Call-to-Action Button */}
        {MAIN_NAV_LINKS.filter((link) => link.isCTA).map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`hidden md:inline-block px-4 py-2 rounded transition ${
              pathname === link.href ? "bg-blue-600" : "bg-blue-500 hover:bg-blue-600"
            }`}
          >
            {link.label}
          </Link>
        ))}

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button
            className="text-white focus:outline-none"
            onClick={() => setMobileOpen((s) => !s)}
            aria-label="Toggle menu"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16m-7 6h7"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`${mobileOpen ? "block" : "hidden"} bg-blue-800 text-white`}>
        <nav className="flex flex-col space-y-2 py-4 px-6">
          {MAIN_NAV_LINKS.map((link) => (
            <div key={link.href}>
              {link.items && link.items.length > 0 ? (
                <div>
                  <button
                    onClick={() => setMobileOpenSub((s) => (s === link.href ? null : link.href))}
                    className={`w-full text-left px-2 py-2 rounded ${pathname === link.href ? 'text-blue-200 font-semibold' : ''}`}
                  >
                    <div className="flex items-center justify-between">
                      <span>{link.label}</span>
                      <span className="text-sm">{mobileOpenSub === link.href ? '−' : '+'}</span>
                    </div>
                  </button>
                  {mobileOpenSub === link.href && (
                    <div className="mt-1 pl-4">
                      {link.items.map((s) => (
                        <Link key={s.href} href={s.href} onClick={() => setMobileOpen(false)} className="block px-2 py-2 rounded hover:bg-blue-700">{s.label}</Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-2 py-2 rounded ${link.isCTA ? 'bg-blue-600 text-white' : ''} ${pathname === link.href ? 'text-blue-200 font-semibold' : ''}`}
                >
                  {link.label}
                </Link>
              )}
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
};

// (legacy DOM toggle removed)
