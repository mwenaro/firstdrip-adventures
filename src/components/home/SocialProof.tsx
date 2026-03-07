"use client";

import React from "react";
import { Star, ShieldCheck, Award, Globe } from "lucide-react";
import { motion } from "motion/react";

export const SocialProof: React.FC = () => {
  return (
    <div className="bg-background-alt border-y border-border/50 py-8 relative overflow-hidden group">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-12">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-6"
          >
            <div className="bg-accent/10 p-3 rounded-2xl">
              <Star className="w-8 h-8 text-accent fill-accent" />
            </div>
            <div>
              <div className="text-2xl font-display font-bold text-foreground">4.9 / 5.0</div>
              <div className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Certified Excellence</div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-12 flex-wrap justify-center opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
          >
            <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest">
              <ShieldCheck className="w-5 h-5 text-accent" />
              Licensed Operator
            </div>
            <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest">
              <Award className="w-5 h-5 text-accent" />
              Eco-Certified
            </div>
            <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest">
              <Globe className="w-5 h-5 text-accent" />
              Local Impact
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-right hidden lg:block"
          >
            <div className="text-sm font-medium text-foreground">Trusted by <span className="text-accent font-bold">1,200+</span> Explorers</div>
            <div className="text-[10px] uppercase tracking-tighter text-muted-foreground">Since 2018 in East Africa</div>
          </motion.div>
        </div>
      </div>
      
      {/* Subtle animated line */}
      <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-accent/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-1000 origin-center" />
    </div>
  );
};
