"use client";

import { TouristDestination } from "@/data/touristDestinations";
import { PlayCircle, ImageIcon, MapPin, Sparkles } from "lucide-react";
import { MagicCard } from "../ui/magic-card";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { Button } from "../ui/button";
import Image from "next/image";
import { motion } from "motion/react";

interface TouristDestinationCardProps {
  destination: TouristDestination;
}

const fallbackImages = [
  "https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?q=80&w=2000&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1581852015102-1424930b5814?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1520116468816-95b69f847357?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=2068&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1523429391038-f14f1659714a?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1510940507204-63c87029676e?q=80&w=2070&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1523805009345-7448845a9e53?q=80&w=2072&auto=format&fit=crop",
];

export const TouristDestinationCard: React.FC<TouristDestinationCardProps> = ({
  destination,
}) => {
  // Simple hash to consistently pick an image based on destination name
  const hash = destination.name.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
  const mainImage = destination.images[0] || fallbackImages[hash % fallbackImages.length];
  
  const galleryImages = destination.images.length > 1 
    ? destination.images.slice(1, 4) 
    : [
        fallbackImages[(hash + 1) % fallbackImages.length],
        fallbackImages[(hash + 2) % fallbackImages.length],
        fallbackImages[(hash + 3) % fallbackImages.length],
      ];

  return (
    <motion.div
      whileHover={{ y: -8 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="h-full"
    >
      <MagicCard 
        className="group h-full flex flex-col bg-card/40 backdrop-blur-sm border-border/50 overflow-hidden rounded-[32px] shadow-xl hover:shadow-2xl transition-all duration-700"
        gradientColor="rgba(var(--accent-rgb), 0.05)"
      >
        {/* Header Image Section */}
        <div className="relative h-64 overflow-hidden">
          <Image
            src={mainImage}
            alt={destination.name}
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
          
          <div className="absolute top-6 left-6 flex gap-2">
            <div className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-black uppercase tracking-widest flex items-center gap-1.5">
              <MapPin className="w-3 h-3 text-accent" />
              {destination.location}
            </div>
          </div>

          {destination.highlight && (
            <div className="absolute bottom-6 left-6 right-6">
              <span className="text-accent text-[10px] font-black uppercase tracking-[0.2em] flex items-center gap-1.5 mb-1">
                <Sparkles className="w-3 h-3" />
                Highlight
              </span>
              <p className="text-white text-sm font-medium line-clamp-1">
                {destination.highlight}
              </p>
            </div>
          )}
        </div>

        <CardHeader className="p-8 pb-4">
          <CardTitle className="text-2xl font-display font-bold text-foreground group-hover:text-primary dark:group-hover:text-accent transition-colors">
            {destination.name}
          </CardTitle>
        </CardHeader>

        <CardContent className="px-8 flex-grow">
          <p className="text-foreground/80 dark:text-muted-foreground text-sm leading-relaxed line-clamp-3 italic font-light">
            &ldquo;{destination.description}&rdquo;
          </p>
          
          {/* Mini Gallery */}
          <div className="grid grid-cols-3 gap-2 mt-6">
            {galleryImages.map((image, index) => (
              <div key={index} className="relative aspect-square rounded-2xl overflow-hidden border border-border/50">
                <Image
                  fill
                  src={image}
                  alt={`${destination.name} thumbnail ${index + 1}`}
                  className="object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
            ))}
          </div>
        </CardContent>

        <CardFooter className="p-8 pt-4 flex items-center justify-between gap-4">
          {destination.videos.length > 0 && (
            <Button variant="ghost" size="sm" className="rounded-full text-primary dark:text-accent hover:text-primary dark:hover:text-accent hover:bg-primary/10 dark:hover:bg-accent/10 transition-colors">
              <PlayCircle className="w-4 h-4 mr-2" />
              Visual Tour
            </Button>
          )}
          <Button variant="outline" className="ml-auto rounded-full px-6 border-primary/20 dark:border-accent/20 text-primary dark:text-accent hover:bg-primary dark:hover:bg-accent hover:text-white transition-all text-[10px] font-black uppercase tracking-widest">
            Explore Details
          </Button>
        </CardFooter>
      </MagicCard>
    </motion.div>
  );
};
