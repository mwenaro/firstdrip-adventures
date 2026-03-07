"use client";

import { ShieldCheck, Snowflake, Users, Heart, Star, Sparkles } from "lucide-react";
import { ShineBorder } from "@/components/ui/shine-border";
import { motion } from "motion/react";

const valueProps = [
  {
    title: "Boutique Curation",
    text: "We don't do mass-market. Each itinerary is a hand-crafted masterpiece tailored to your unique spirit of adventure.",
    icon: Sparkles,
    color: "hsl(var(--accent))",
  },
  {
    title: "Elite Local Guides",
    text: "Access the hidden soul of Africa with guides who carry generations of wisdom and local storytelling.",
    icon: Users,
    color: "#06B6D4",
  },
  {
    title: "Uncompromising Safety",
    text: "Travel with peace of mind. Our 24/7 concierge and certified operators ensure every detail is secured.",
    icon: ShieldCheck,
    color: "#10B981",
  },
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section className="relative py-24 md:py-32 bg-muted/30 overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20 max-w-3xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 border border-accent/20 text-primary dark:text-accent text-[10px] font-black uppercase tracking-[0.2em] mb-4"
          >
            <Star className="w-3 h-3 fill-primary dark:fill-accent text-primary dark:text-accent" />
            The FirstDrip Standard
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6"
          >
            Crafting Unforgettable <span className="text-primary dark:text-accent italic font-normal">Narratives</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-foreground/80 dark:text-muted-foreground text-lg leading-relaxed italic"
          >
            &ldquo;We don&apos;t just book trips; we curate the moments that define a lifetime.&rdquo;
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {valueProps.map((prop, index) => (
            <motion.div
              key={prop.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
            >
              <ShineBorder
                className="relative flex flex-col p-10 bg-card/40 backdrop-blur-md border border-border/50 rounded-2xl h-full shadow-sm hover:shadow-xl transition-all duration-500 overflow-hidden group"
                color={["#EAB308", "#F97316", "#06B6D4"]}
                borderWidth={1.5}
              >
                <div className="mb-6 p-4 rounded-xl bg-accent/5 w-fit group-hover:bg-accent/10 transition-colors">
                  <prop.icon className="w-8 h-8 text-primary dark:text-accent group-hover:scale-110 transition-transform duration-500" />
                </div>
                <h3 className="text-2xl font-display font-bold mb-4 text-foreground group-hover:text-primary dark:group-hover:text-accent transition-colors">
                  {prop.title}
                </h3>
                <p className="text-foreground/80 dark:text-muted-foreground leading-relaxed">
                  {prop.text}
                </p>
                <div className="mt-8 flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-accent/0 group-hover:text-accent/100 transition-all duration-500">
                  <Heart className="w-3 h-3" />
                  Experience Excellence
                </div>
              </ShineBorder>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Atmospheric Decoration */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[140px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />
    </section>
  );
};
