"use client";

import { TouristDestinationCard } from "@/components/custom/TouristDestinationCard";
import { kenyaTouristDestinations } from "@/data/touristDestinations";
import { motion } from "motion/react";
import { Map, Sparkles, Navigation } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function DestinationsPage() {
  return (
    <main className="min-h-screen bg-background">
      {/* Cinematic Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('/revamp/zanzibar.png')] bg-cover bg-center bg-no-repeat">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-2 text-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-6"
          >
            <Navigation className="w-4 h-4" />
            Vistas of East Africa
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6 uppercase tracking-tight"
          >
            Iconic <span className="text-accent italic font-normal">Sanctuaries</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto italic font-light font-display"
          >
            From the infinite horizons of the Serengeti to the turquoise whispers 
            of the Swahili Coast.
          </motion.p>
        </div>
        
        {/* Decorative Savanna Line */}
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      </section>

      {/* Destination Grid */}
      <section className="py-24 relative">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {kenyaTouristDestinations.map((destination, index) => (
              <motion.div
                key={destination.name + index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
              >
                <TouristDestinationCard destination={destination} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tailored Advice Section */}
      <section className="py-24 bg-background-alt relative border-t border-border/50">
        <div className="container mx-auto px-6">
          <div className="bg-card/40 backdrop-blur-xl border border-border/50 rounded-[40px] p-12 md:p-20 relative overflow-hidden text-center">
            <div className="max-w-2xl mx-auto space-y-8 relative z-10">
              <Sparkles className="w-8 h-8 text-accent mx-auto" />
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground">
                Seeking a <span className="text-accent italic font-normal">Hidden Path?</span>
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed italic">
                &ldquo;East Africa reveals her secrets to those who ask. Our travel designers specify 
                exclusive access to conservancies and private shores.&rdquo;
              </p>
              <div className="pt-6">
                <Link href="/contact">
                  <Button className="h-16 px-12 rounded-full bg-accent text-accent-foreground hover:bg-foreground hover:text-white transition-all text-sm font-bold uppercase tracking-[0.2em] shadow-xl hover:shadow-accent/20">
                    Consult a Travel Designer
                  </Button>
                </Link>
              </div>
            </div>
            {/* Visual Decor */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />
          </div>
        </div>
      </section>
    </main>
  );
}
