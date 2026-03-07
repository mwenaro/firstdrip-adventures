"use client";

import { Quote, Star, MapPin } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { motion } from "motion/react";

const testimonials = [
  {
    name: "Elena Richardson",
    location: "London, UK",
    text: "An otherworldly experience. From the golden plains of the Mara to the private sundowners, FirstDrip curated a narrative of Africa we'll never forget.",
    image: "/testimonials/jane.webp",
    rating: 5
  },
  {
    name: "Marcus Thorne",
    location: "New York, USA",
    text: "The wildlife encounters were visceral and profound. The boutique nature of the trip meant we were always where the magic was happening, far from the crowds.",
    image: "/testimonials/john.webp",
    rating: 5
  },
  {
    name: "Sophie Chen",
    location: "Singapore",
    text: "Absolute perfection in every detail. The concierge service felt like having a local friend guiding us through the most exclusive corners of East Africa.",
    image: "/testimonials/alice.webp",
    rating: 5
  }
];

export const Testimonials: React.FC = () => {
  const [failed, setFailed] = useState<Record<string, boolean>>({});
  const src = (image: string) => (failed[image] ? "/placeholder.svg" : image);

  return (
    <section className="relative py-24 md:py-32 bg-background-alt overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] translate-x-1/3 -translate-y-1/3 pointer-events-none" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-accent font-bold uppercase tracking-widest text-[10px] mb-4 flex items-center gap-2"
            >
              <Quote className="w-3 h-3 fill-accent" />
              The Guestbook
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4"
            >
              Voices of the <span className="text-accent italic font-normal">Wild</span>
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-muted-foreground text-sm max-w-sm italic md:text-right"
          >
            &ldquo;We measure our success by the stories our guests carry home.&rdquo;
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((test, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="glass glow-hover border-border/50 p-10 rounded-3xl relative group transition-smooth"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(test.rating)].map((_, i) => (
                  <Star key={i} className="w-3 h-3 text-accent fill-accent" />
                ))}
              </div>
              
              <p className="text-muted-foreground text-lg leading-relaxed mb-8 italic">
                &ldquo;{test.text}&rdquo;
              </p>
              
              <div className="flex items-center gap-4 pt-6 border-t border-border/50">
                <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-accent/20">
                  <Image
                    fill
                    src={src(test.image)}
                    alt={test.name}
                    className="object-cover"
                    onError={() => setFailed((p) => ({ ...p, [test.image]: true }))}
                  />
                </div>
                <div>
                  <h4 className="font-display font-bold text-foreground">{test.name}</h4>
                  <div className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    <MapPin className="w-3 h-3 text-accent" />
                    {test.location}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
