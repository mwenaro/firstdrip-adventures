"use client";

import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, ArrowUp, Compass, Heart, MessageSquare } from "lucide-react";
import Link from "next/link";
import { motion } from "motion/react";
import { Button } from "../ui/button";

export const Footer: React.FC = () => {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });
  
  return (
    <footer className="bg-primary dark:bg-card/40 dark:backdrop-blur-md text-primary-foreground dark:text-foreground pt-32 pb-12 relative overflow-hidden border-t border-white/5 dark:border-border/50">
      {/* Background Decoration */}
      <div className="absolute top-0 left-1/4 w-[1000px] h-[1000px] bg-accent/5 rounded-full blur-[150px] -translate-y-1/2 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">
          
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-8">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-12 h-12 rounded-2xl bg-accent flex items-center justify-center text-accent-foreground group-hover:rotate-[360deg] transition-transform duration-1000">
                <Compass className="w-7 h-7" />
              </div>
              <span className="text-3xl font-display font-bold tracking-tight">
                FirstDrip <span className="text-accent italic font-normal">Adventures</span>
              </span>
            </Link>
            <p className="text-primary-foreground/60 dark:text-muted-foreground text-lg leading-relaxed font-light italic">
              &ldquo;We don&apos;t just show you Africa; we help you experience its soul through hand-crafted, boutique adventures.&rdquo;
            </p>
            <div className="flex gap-4">
              {[Facebook, Instagram, Twitter].map((Icon, i) => (
                <Link key={i} href="#" className="w-10 h-10 rounded-full border border-white/10 dark:border-border/50 flex items-center justify-center hover:bg-accent hover:border-accent dark:hover:border-accent hover:text-accent-foreground transition-all duration-300">
                  <Icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">Experiences</h4>
            <ul className="space-y-4">
              {["Luxury Safaris", "Coastal Paradises", "Cultural Immersions", "Private Expeditions"].map((item) => (
                <li key={item}>
                  <Link href="/packages" className="text-primary-foreground/70 dark:text-muted-foreground hover:text-accent dark:hover:text-foreground transition-colors text-sm font-medium">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-accent">The Studio</h4>
            <ul className="space-y-4">
              {["Our Narrative", "Bespoke Planning", "Impact & Ethics", "Contact Concierge"].map((item) => (
                <li key={item}>
                  <Link href="/about-us" className="text-primary-foreground/70 dark:text-muted-foreground hover:text-accent dark:hover:text-foreground transition-colors text-sm font-medium">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-white/5 dark:bg-card/40 backdrop-blur-xl border border-white/10 dark:border-border/50 p-8 rounded-3xl space-y-6">
              <h4 className="text-xl font-display font-bold text-white dark:text-foreground flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-accent" />
                Start a Conversation
              </h4>
              <p className="text-primary-foreground/60 dark:text-muted-foreground text-sm leading-relaxed">
                Connect with our travel designers to begin crafting your bespoke East African narrative.
              </p>
              <div className="space-y-4 pt-4">
                <Link href="mailto:concierge@firstdrip.com" className="flex items-center gap-3 text-sm hover:text-accent dark:hover:text-accent transition-colors">
                  <Mail className="w-4 h-4 text-accent" />
                  concierge@firstdrip.com
                </Link>
                <Link href="tel:+254712345678" className="flex items-center gap-3 text-sm hover:text-accent dark:hover:text-accent transition-colors">
                  <Phone className="w-4 h-4 text-accent" />
                  +254 (0) 712 345 678
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 dark:border-border/20 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-8 text-[10px] uppercase font-bold tracking-widest text-primary-foreground/40 dark:text-muted-foreground/60">
            <span>© {new Date().getFullYear()} FirstDrip Adventures</span>
            <Link href="/privacy" className="hover:text-accent">Privacy Philosophy</Link>
            <Link href="/terms" className="hover:text-accent">Terms of Engagement</Link>
          </div>
          
          <div className="flex items-center gap-4">
             <button
              onClick={scrollToTop}
              className="w-12 h-12 rounded-full border border-white/10 dark:border-border/50 flex items-center justify-center hover:bg-white dark:hover:bg-foreground hover:text-primary dark:hover:text-background transition-all group"
            >
              <ArrowUp className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
            </button>
            <span className="text-[10px] font-black uppercase tracking-widest text-primary-foreground/40 dark:text-muted-foreground/60 hidden md:block">Back to horizon</span>
          </div>
        </div>
      </div>
      
      {/* Decorative Savanna Line */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
    </footer>
  );
};
