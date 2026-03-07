"use client";

import { Plane, ChevronRight, ShieldCheck, Map, Clock } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { Button } from "../ui/button";
import { SparklesText } from "../ui/sparkles-text";

const HERO_IMAGE = "/revamp/hero-safari.png";
const HERO_FALLBACK = "/featured-tours/zanzibar-archipelago.jpg";

export const HeroSection: React.FC = () => {
  const [heroSrc, setHeroSrc] = useState(HERO_IMAGE);
  const containerRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[95vh] flex items-center justify-center overflow-hidden bg-background"
    >
      {/* Parallax Background */}
      <motion.div 
        style={{ y: reducedMotion ? 0 : y1, opacity }}
        className="absolute inset-0 z-0"
      >
        <Image
          src={heroSrc}
          alt="Luxury Safari Adventure"
          fill
          priority
          sizes="100vw"
          className="object-cover scale-105"
          onError={() => setHeroSrc(HERO_FALLBACK)}
        />
        {/* Advanced Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-background/95 lg:to-background" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/40 via-transparent to-transparent hidden lg:block" />
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container mx-auto px-6 z-10 relative pt-20"
      >
        <div className="max-w-4xl mr-auto text-left lg:text-center lg:mx-auto">
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/20 border border-accent/30 text-accent text-xs font-bold uppercase tracking-widest mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
            </span>
            Luxury Boutique Adventures
          </motion.div>

          <motion.h1 
            variants={itemVariants} 
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-white mb-6 leading-[0.9] tracking-tight"
          >
            Explore <span className="text-accent italic font-normal">the Soul</span> of East Africa
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-white/90 font-light max-w-2xl mb-10 lg:mx-auto leading-relaxed shadow-sm"
          >
            From the golden plains of the Maasai Mara to the turquoise shores of Zanzibar. 
            Experience curated safaris designed for the discerning traveler.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 lg:justify-center">
            <Link href="/packages">
              <Button 
                size="lg" 
                className="w-full sm:w-auto h-16 px-10 rounded-full bg-accent text-accent-foreground hover:bg-white hover:text-accent transition-all text-lg font-bold group shadow-xl hover:shadow-accent/20"
              >
                Start Your Adventure
                <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/booking">
              <Button 
                size="lg" 
                variant="outline"
                className="w-full sm:w-auto h-16 px-10 rounded-full border-white/30 bg-white/10 backdrop-blur-md text-white hover:bg-white hover:text-primary transition-all text-lg font-bold"
              >
                Book a Direct Consultation
              </Button>
            </Link>
          </motion.div>

          {/* Trust Pills */}
          <motion.div 
            variants={itemVariants}
            className="mt-16 flex items-center lg:justify-center gap-4 md:gap-8 flex-wrap opacity-80"
          >
            <div className="flex items-center gap-2 text-white/80 text-sm font-medium">
              <ShieldCheck className="w-5 h-5 text-accent" />
              Certified Excellence
            </div>
            <div className="flex items-center gap-2 text-white/80 text-sm font-medium">
              <Map className="w-5 h-5 text-accent" />
              Local Perspectives
            </div>
            <div className="flex items-center gap-2 text-white/80 text-sm font-medium">
              <Clock className="w-5 h-5 text-accent" />
              24/7 Concierge Support
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Modern Decoration */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-40">
        <span className="text-[10px] text-white uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-white to-transparent" />
      </div>
    </section>
  );
};
