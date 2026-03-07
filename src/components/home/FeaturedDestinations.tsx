"use client";

import { MapPin, ChevronRight, Compass } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { MagicCard } from "@/components/ui/magic-card";
import { motion } from "motion/react";
import Link from "next/link";

const featuredDestinations = [
  {
    name: "Maasai Mara",
    description: "Witness the breathtaking Great Migration and encounter the Big Five in their natural habitat.",
    image: "/featured-tours/masai-mara-great-migration.jpg",
    accent: "#EAB308",
  },
  {
    name: "Zanzibar Archipelago",
    description: "Surrender to the allure of turquoise waters, white sands, and ancient Swahili spice trade history.",
    image: "/featured-tours/zanzibar-archipelago.jpg",
    accent: "#06B6D4",
  },
  {
    name: "Serengeti National Park",
    description: "Explore the endless plains where the circle of life unfolds in its most raw and majestic form.",
    image: "/featured-tours/serengeti-national-park.jpg",
    accent: "#F97316",
  },
];

export const FeaturedDestinations: React.FC = () => {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden bg-background-alt">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-2 text-accent font-bold uppercase tracking-widest text-xs mb-4"
            >
              <Compass className="w-4 h-4" />
              Iconic East Africa
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4"
            >
              Curated <span className="text-accent italic font-normal">Destinations</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-muted-foreground text-lg leading-relaxed"
            >
              From the vast golden savannas of the Mara to the whisper-soft sands of the Swahili coast, 
              we bring you the most exclusive encounters in East Africa.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Link href="/destinations">
              <Button variant="outline" className="rounded-full px-8 py-6 border-accent/20 text-accent hover:bg-accent hover:text-white transition-all group">
                View All Destinations
                <ChevronRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredDestinations.map((dest, index) => (
            <motion.div
              key={dest.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
            >
              <MagicCard
                className="group flex flex-col h-full bg-card/50 backdrop-blur-sm border-border/50 overflow-hidden cursor-pointer"
                gradientColor={dest.accent + "20"}
                gradientFrom={dest.accent}
                gradientTo="#EAB308"
              >
                <div className="relative h-72 w-full overflow-hidden">
                  <Image
                    src={dest.image}
                    alt={dest.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                  <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white">
                    <MapPin className="w-4 h-4 text-accent" />
                    <span className="text-sm font-bold tracking-wider uppercase">{dest.name}</span>
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-display font-bold mb-3 group-hover:text-accent transition-colors">
                    {dest.name}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6 flex-grow italic">
                    &ldquo;{dest.description}&rdquo;
                  </p>
                  <div className="flex items-center justify-between pt-6 border-t border-border/50 mt-auto">
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-foreground/40">Travel Boutique</span>
                    <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all">
                      <ChevronRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </MagicCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background Decoration */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px] pointer-events-none" />
    </section>
  );
};

