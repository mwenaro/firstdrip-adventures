"use client";

import { MAIN_NAV_LINKS } from "@/data/nav";
import { Compass, Moon, Sun, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState, useEffect } from "react";
import { useTheme } from "next-themes";
import { motion, AnimatePresence } from "motion/react";

export const Header = () => {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed w-full z-50 left-0 top-0 transition-all duration-500 border-b ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-border/50 py-3 shadow-lg"
          : "bg-transparent border-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <Link
          href="/"
          className="group flex items-center gap-3 text-2xl font-display font-bold text-foreground transition-all"
        >
          <motion.div
            animate={{ rotate: scrolled ? 360 : 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="p-1.5 rounded-full bg-accent text-accent-foreground shadow-md group-hover:scale-110 transition-transform"
          >
            <Compass className="h-6 w-6 shrink-0" aria-hidden />
          </motion.div>
          <span className="tracking-tight group-hover:text-primary dark:group-hover:text-accent transition-colors">
            FirstDrip <span className="text-primary dark:text-accent">Adventures</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {MAIN_NAV_LINKS.filter((link) => !link.isCTA).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`relative py-1 text-sm font-medium tracking-wide hover:text-primary dark:hover:text-accent transition-colors ${
                pathname === link.href ? "text-primary dark:text-accent" : "text-foreground/80"
              }`}
            >
              {link.label}
              {pathname === link.href && (
                <motion.div
                  layoutId="header-nav-underline"
                  className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent rounded-full"
                />
              )}
            </Link>
          ))}

          <div className="flex items-center gap-4 pl-4 border-l border-border/50">
            <button
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2.5 rounded-full bg-secondary/50 hover:bg-secondary text-foreground hover:text-primary dark:hover:text-accent transition-all focus:outline-none focus:ring-2 focus:ring-ring border border-border/30"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            >
              <Sun className="h-4 w-4 block dark:hidden text-foreground" />
              <Moon className="h-4 w-4 hidden dark:block" />
            </button>

            {MAIN_NAV_LINKS.filter((link) => link.isCTA).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-6 py-2.5 rounded-full bg-accent text-accent-foreground font-semibold text-sm shadow-md hover:shadow-xl hover:-translate-y-0.5 transition-all"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>

        {/* Mobile Toggle */}
        <div className="md:hidden flex items-center gap-3">
          <button
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-full bg-secondary/50 text-foreground"
            aria-label="Toggle theme"
          >
            <Sun className="h-4 w-4 block dark:hidden" />
            <Moon className="h-4 w-4 hidden dark:block" />
          </button>
          <button
            type="button"
            className="p-2 rounded-full bg-accent text-accent-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            onClick={() => setMobileOpen((s) => !s)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden absolute top-full left-0 w-full bg-background/95 backdrop-blur-xl border-b border-border shadow-2xl"
          >
            <nav className="flex flex-col gap-2 py-8 px-6">
              {MAIN_NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-3 px-4 rounded-xl text-lg font-medium transition-all ${
                    link.isCTA
                      ? "bg-accent text-accent-foreground mt-4 text-center shadow-lg"
                      : pathname === link.href
                      ? "bg-accent/10 text-primary dark:text-accent font-bold"
                      : "hover:bg-muted"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
