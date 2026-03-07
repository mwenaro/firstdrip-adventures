"use client";


import { TourPackageList } from "@/components/packages/TourPackageList";
import { motion } from "motion/react";
import { Compass, Sparkles, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function TourPackagesPage() {
  return (
    <main className="min-h-screen bg-background-alt">
      {/* Cinematic Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('/revamp/serengeti.png')] bg-cover bg-center bg-no-repeat">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-2 text-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-6"
          >
            <Compass className="w-4 h-4" />
            The FirstDrip Collection
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-bold text-white mb-6 uppercase tracking-tight"
          >
            Bespoke <span className="text-accent italic font-normal">Journeys</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto italic font-light"
          >
            &ldquo;From the untamed savannas to the crystal horizons of the Swahili coast, 
            discover itineraries crafted for the discerning soul.&rdquo;
          </motion.p>
        </div>
        
        {/* Decorative Savanna Line */}
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      </section>

      {/* Main Content Area */}
      <section className="relative z-10 -mt-12">
        <div className="container mx-auto px-6">
          <TourPackageList limit={0} />
        </div>
      </section>

      {/* Custom Itinerary CTA */}
      <section className="py-24 bg-background-alt relative overflow-hidden">
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent/10 border border-accent/20 text-accent text-[10px] font-black uppercase tracking-widest">
              <Sparkles className="w-3 h-3" />
              Not Finding Your Dream?
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground">
              Design a <span className="text-accent italic font-normal">Custom Narrative</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Our travel designers are masters of the unseen. If our curated journeys don&apos;t match your vision, 
              let us build a bespoke expedition from the ground up, tailored exactly to your spirit.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-6">
              <Link href="/booking">
                <Button className="h-16 px-10 rounded-full bg-accent text-accent-foreground hover:bg-foreground hover:text-white transition-all text-sm font-bold uppercase tracking-[0.2em] shadow-xl hover:shadow-accent/20">
                  Begin Custom Planning
                </Button>
              </Link>
              <Link href="/contact">
                <Button variant="outline" className="h-16 px-10 rounded-full border-accent/20 text-accent hover:bg-accent hover:text-white transition-all text-sm font-bold uppercase tracking-[0.2em]">
                  Speak with a Specialist
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Background Decor */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 translate-x-1/4 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[80px] pointer-events-none" />
      </section>
    </main>
  );
}
