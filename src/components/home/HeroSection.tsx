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
      className="relative min-h-[95vh] flex items-center justify-center overflow-hidden bg-background-alt"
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
        <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-white/10 to-background-alt lg:to-background-alt dark:from-black/40 dark:via-transparent dark:to-background-alt dark:lg:to-background-alt" />
        <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-white/10 to-transparent dark:from-background-alt/40 dark:via-transparent dark:to-transparent hidden lg:block" />
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container mx-auto px-6 z-10 relative pt-20"
      >
        <div className="max-w-4xl mr-auto text-left lg:text-center lg:mx-auto">
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary dark:bg-accent/20 dark:border-accent/30 dark:text-accent text-xs font-bold uppercase tracking-widest mb-6">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary dark:bg-accent opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary dark:bg-accent"></span>
            </span>
            Luxury Boutique Adventures
          </motion.div>

          <motion.h1 
            variants={itemVariants} 
            className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-foreground dark:text-white mb-6 leading-[0.9] tracking-tight drop-shadow-md"
          >
            Explore <span className="text-primary dark:text-[#FFD700] italic font-normal drop-shadow-lg">the Soul</span> of East Africa
          </motion.h1>

          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-foreground/90 dark:text-white/90 font-light max-w-2xl mb-10 lg:mx-auto leading-relaxed shadow-sm"
          >
            From the golden plains of the Maasai Mara to the turquoise shores of Zanzibar. 
            Experience curated safaris designed for the discerning traveler.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 lg:justify-center">
            <Link href="/packages">
              <Button 
                size="lg" 
                className="w-full sm:w-auto h-16 px-10 rounded-full bg-primary text-primary-foreground dark:bg-accent dark:text-accent-foreground hover:bg-foreground hover:text-white dark:hover:bg-white dark:hover:text-primary transition-all text-lg font-bold group shadow-xl hover:shadow-primary/20 dark:hover:shadow-accent/20"
              >
                Start Your Adventure
                <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/booking">
              <Button 
                size="lg" 
                variant="outline"
                className="w-full sm:w-auto h-16 px-10 rounded-full border-primary/30 bg-primary/5 text-primary hover:bg-primary hover:text-primary-foreground dark:border-white/30 dark:bg-white/10 backdrop-blur-md dark:text-white dark:hover:bg-white dark:hover:text-primary transition-all text-lg font-bold"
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
            <div className="flex items-center gap-2 text-foreground/80 dark:text-white/80 text-sm font-medium">
              <ShieldCheck className="w-5 h-5 text-primary dark:text-accent" />
              Certified Excellence
            </div>
            <div className="flex items-center gap-2 text-foreground/80 dark:text-white/80 text-sm font-medium">
              <Map className="w-5 h-5 text-primary dark:text-accent" />
              Local Perspectives
            </div>
            <div className="flex items-center gap-2 text-foreground/80 dark:text-white/80 text-sm font-medium">
              <Clock className="w-5 h-5 text-primary dark:text-accent" />
              24/7 Concierge Support
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Modern Decoration */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce opacity-40">
        <span className="text-[10px] text-primary/60 dark:text-white uppercase tracking-[0.3em]">Scroll</span>
        <div className="w-px h-12 bg-gradient-to-b from-primary/60 dark:from-white to-transparent" />
      </div>
    </section>
  );
};
