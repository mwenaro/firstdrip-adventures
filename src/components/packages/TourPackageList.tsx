"use client";

import React, { useState } from "react";
import { 
  CheckCircle, 
  XCircle, 
  Clock, 
  Calendar, 
  MapPin, 
  Users, 
  ChevronRight, 
  Info,
  ArrowRight,
  ShieldCheck,
  Award,
  Globe
} from "lucide-react";
import Link from "next/link";
import { TourPackage as ITourPackage, tourPackages } from "@/data/tourPackages";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "motion/react";
import { Badge } from "@/components/ui/badge";
import Image from "next/image";

const fallbackImages = [
  "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=2068&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1547471080-7cb2ac647081?q=80&w=2065&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1504109586057-7a2ae83d1338?q=80&w=2071&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1493962853295-0fd70327578a?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1521651201144-634f700b36ef?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1523805009345-7448845a9e53?q=80&w=2072&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1534133499103-bede546193b2?q=80&w=2072&auto=format&fit=crop",
];

const TourPackage: React.FC<ITourPackage & { index: number }> = ({ 
  title, included, excluded, itinerary, index 
}) => {
  const [activeTab, setActiveTab] = useState<"itinerary" | "details">("itinerary");

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.8 }}
      className="group bg-card/40 backdrop-blur-md border border-border/50 rounded-3xl overflow-hidden hover:shadow-2xl transition-all duration-700 flex flex-col"
    >
      {/* Dynamic Hero Image for Package */}
      <div className="relative h-64 md:h-80 w-full overflow-hidden border-b border-border/50 shrink-0">
        <Image 
          src={fallbackImages[index % fallbackImages.length]} 
          alt={title} 
          fill 
          className="object-cover transition-transform duration-1000 group-hover:scale-105" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
      </div>

      <div className="flex flex-col lg:flex-row flex-grow">
        {/* Left: Content Area */}
        <div className="flex-grow p-8 md:p-12">
          <div className="flex items-center gap-3 mb-6">
            <Badge variant="outline" className="rounded-full px-4 py-1 border-primary/30 dark:border-accent/30 text-primary dark:text-accent bg-primary/5 dark:bg-accent/5 font-bold tracking-widest text-[10px] uppercase">
              Boutique Adventure
            </Badge>
            <div className="flex items-center gap-1 text-muted-foreground text-xs">
              <Clock className="w-3 h-3" />
              <span>{itinerary.length} Days</span>
            </div>
          </div>

          <h3 className="text-2xl md:text-3xl lg:text-4xl font-display font-bold text-foreground mb-8 leading-tight group-hover:text-primary dark:group-hover:text-accent transition-colors">
            {title}
          </h3>

          {/* Custom Tabs */}
          <div className="flex gap-8 border-b border-border/50 mb-10">
            {["itinerary", "details"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab as any)}
                className={`pb-4 text-sm font-bold uppercase tracking-[0.2em] transition-all relative ${
                  activeTab === tab ? "text-primary dark:text-accent" : "text-foreground/80 dark:text-muted-foreground hover:text-foreground"
                }`}
              >
                {tab}
                {activeTab === tab && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent" 
                  />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {activeTab === "itinerary" ? (
              <motion.div
                key="itinerary"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
                className="space-y-8"
              >
                {itinerary.map((day, dIdx) => (
                  <div key={dIdx} className="relative pl-8 border-l border-border/50 last:border-0 pb-8 last:pb-0">
                    <div className="absolute left-[-5px] top-0 w-[9px] h-[9px] rounded-full bg-primary dark:bg-accent" />
                    <h4 className="text-lg font-display font-bold text-foreground mb-3">{day.title}</h4>
                    <p className="text-foreground/80 dark:text-muted-foreground text-sm leading-relaxed line-clamp-3 hover:line-clamp-none transition-all cursor-pointer">
                      {day.description}
                    </p>
                  </div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="details"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="grid md:grid-cols-2 gap-12"
              >
                <div>
                  <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-foreground mb-6">
                    <CheckCircle className="w-4 h-4 text-primary dark:text-accent" />
                    What&apos;s Included
                  </h4>
                  <ul className="space-y-4">
                    {included.slice(0, 6).map((item, iIdx) => (
                      <li key={iIdx} className="flex gap-3 text-sm text-foreground/80 dark:text-muted-foreground leading-relaxed">
                        <span className="text-primary dark:text-accent">•</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-foreground mb-6">
                    <Info className="w-4 h-4 text-foreground/80 dark:text-muted-foreground" />
                    Essential Info
                  </h4>
                  <p className="text-sm text-foreground/80 dark:text-muted-foreground italic leading-relaxed mb-6">
                    Please note: local flights and personal insurance are typically not included in the base boutique packages.
                  </p>
                  <Button variant="link" className="p-0 text-accent font-bold uppercase tracking-widest text-[10px] items-center gap-2 underline">
                    Download Full PDF Dossier
                    <ArrowRight className="w-3 h-3" />
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Right: Summary / CTA Area */}
        <div className="lg:w-96 bg-primary/5 dark:bg-accent/5 border-l border-border/50 p-8 md:p-12 flex flex-col justify-center items-center text-center">
          <Calendar className="w-12 h-12 text-primary/30 dark:text-accent/30 mb-8" />
          <h4 className="text-xl font-display font-bold text-foreground mb-4">Ready to Begin?</h4>
          <p className="text-sm text-foreground/80 dark:text-muted-foreground mb-10 leading-relaxed italic">
            &ldquo;One&apos;s destination is never a place, but a new way of seeing things.&rdquo;
          </p>
          
          <div className="w-full space-y-4">
            <Link href="/booking" className="block w-full">
              <Button className="w-full h-16 rounded-full bg-accent text-white dark:text-accent-foreground hover:bg-foreground hover:text-white transition-all text-sm font-bold uppercase tracking-[0.2em] shadow-xl hover:shadow-accent/20">
                Book This Journey
              </Button>
            </Link>
            <Button variant="outline" className="w-full h-16 rounded-full border-primary/30 dark:border-accent/20 text-primary dark:text-accent hover:bg-primary dark:hover:bg-accent hover:text-white transition-all text-sm font-bold uppercase tracking-[0.2em]">
              Request Customization
            </Button>
          </div>
          
          <div className="mt-12 flex items-center gap-6 opacity-40 grayscale">
            <ShieldCheck className="w-6 h-6" />
            <Award className="w-6 h-6" />
            <Globe className="w-6 h-6" />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

interface TourPackagesProps {
  limit?: number;
  showMoreBtn?: boolean;
}

export const TourPackageList: React.FC<TourPackagesProps> = ({
  limit = 3,
  showMoreBtn = false
}) => {
  const [tours, setTours] = useState(tourPackages.slice(0, limit === 0 ? tourPackages.length : limit));

  return (
    <section className="py-24 md:py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-primary dark:text-accent font-bold uppercase tracking-widest text-[10px] mb-4"
            >
              Exquisite Itineraries
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-foreground"
            >
              Bespoke <span className="text-primary dark:text-accent italic font-normal">Experiences</span>
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-foreground/80 dark:text-muted-foreground text-sm max-w-sm italic text-right md:text-left"
          >
            Meticulously planned pathways through the wild and the serene. Your luxury safari starts here.
          </motion.p>
        </div>

        <div className="grid gap-12">
          {tours.map((tour, index) => (
            <TourPackage key={index} index={index} {...tour} />
          ))}
        </div>

        {showMoreBtn && limit !== 0 && tours.length !== tourPackages.length && (
          <div className="mt-20 flex justify-center">
            <Button 
              variant="outline" 
              className="rounded-full px-12 py-8 border-accent/20 text-accent hover:bg-accent hover:text-white transition-all font-bold uppercase tracking-widest text-xs"
              onClick={() => setTours(tourPackages)}
            >
              Discover More Journeys
            </Button>
          </div>
        )}
      </div>

      {/* Background Ornaments */}
      <div className="absolute top-0 right-0 translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border border-accent/5 rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 -translate-x-1/2 translate-y-1/2 w-[600px] h-[600px] border border-accent/5 rounded-full pointer-events-none" />
    </section>
  );
};

