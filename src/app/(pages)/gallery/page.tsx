"use client";

import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import { useState } from "react";
import { X, ChevronLeft, ChevronRight, Camera, Maximize2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const images = [
    { src: "/featured-tours/lake-nakuru.jpg", alt: "Golden Hour at Lake Nakuru", location: "Kenya" },
    { src: "/featured-tours/amboseli-national-park.jpg", alt: "Tusker Procession", location: "Amboseli" },
    { src: "/featured-tours/ngorongoro-crater.jpg", alt: "Crater Caldera", location: "Ngorongoro" },
    { src: "/featured-tours/masai-mara-great-migration.jpg", alt: "The Great Migration", location: "Maasai Mara" },
    { src: "/featured-tours/serengeti-national-park.jpg", alt: "Endless Plains", location: "Serengeti" },
    { src: "/featured-tours/zanzibar-archipelago.jpg", alt: "Turquoise Stillness", location: "Zanzibar" },
    { src: "/featured-tours/lake-nakuru.jpg", alt: "Primal Instinct", location: "Nakuru" },
    { src: "/featured-tours/amboseli-national-park.jpg", alt: "Kilimanjaro Sentinels", location: "Amboseli" },
    { src: "/featured-tours/ngorongoro-crater.jpg", alt: "Savanna Silhouette", location: "Ngorongoro" },
    { src: "/featured-tours/masai-mara-great-migration.jpg", alt: "Thunder of Hooves", location: "Maasai Mara" },
    { src: "/featured-tours/serengeti-national-park.jpg", alt: "Leopard's Gaze", location: "Serengeti" },
    { src: "/featured-tours/zanzibar-archipelago.jpg", alt: "Swahili Tradition", location: "Stone Town" },
];

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const handleNext = () => {
    setSelectedImage((prev) =>
      prev !== null ? (prev + 1) % images.length : null
    );
  };

  const handlePrev = () => {
    setSelectedImage((prev) =>
      prev !== null ? (prev - 1 + images.length) % images.length : null
    );
  };

  return (
    <main className="min-h-screen bg-background pb-32">
      {/* Cinematic Hero Section */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('/revamp/luxury_safari_hero_1772858204609.png')] bg-cover bg-center bg-no-repeat">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-2 text-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-6"
          >
            <Camera className="w-4 h-4" />
            The Savanna Lens
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl md:text-7xl font-display font-bold text-white mb-6 uppercase tracking-tight"
          >
            Captured <span className="text-accent italic font-normal">Spirit</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto italic font-light font-display"
          >
            A visual anthology of the most exclusive and profound encounters 
            across the East African wild.
          </motion.p>
        </div>
        
        {/* Decorative Line */}
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      </section>

      {/* Gallery Grid */}
      <section className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
            {images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (index % 3) * 0.1 }}
                className="group relative h-[450px] overflow-hidden rounded-[32px] cursor-none"
                onClick={() => setSelectedImage(index)}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className="object-cover transition-transform duration-[2s] group-hover:scale-110"
                />
                
                {/* Overlay Details */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-700 flex flex-col justify-end p-8">
                  <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-700 delay-100">
                    <span className="text-accent text-[10px] font-black uppercase tracking-widest flex items-center gap-2 mb-2">
                       <Sparkles className="w-3 h-3" />
                       {image.location}
                    </span>
                    <h3 className="text-white text-2xl font-display font-bold mb-4">{image.alt}</h3>
                    <div className="inline-flex items-center gap-2 text-white/50 text-[10px] font-bold uppercase tracking-widest">
                      <Maximize2 className="w-3 h-3" />
                      View Full Frame
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div
            className="fixed inset-0 bg-black/95 flex items-center justify-center z-[100] backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Close Button */}
            <Button
              variant="ghost"
              size="icon"
              className="absolute top-8 right-8 text-white/50 hover:text-white hover:bg-white/10 rounded-full w-12 h-12"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-6 h-6" />
            </Button>

            {/* Navigation */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-12 z-10">
              <Button
                variant="ghost"
                size="icon"
                className="text-white/50 hover:text-white hover:bg-white/10 rounded-full w-14 h-14"
                onClick={(e) => { e.stopPropagation(); handlePrev(); }}
              >
                <ChevronLeft className="w-8 h-8" />
              </Button>
              
              <div className="flex flex-col items-center">
                <span className="text-accent text-[10px] font-black uppercase tracking-widest mb-1">
                  {images[selectedImage].location}
                </span>
                <span className="text-white/40 text-[10px] font-bold tracking-[0.3em]">
                  {selectedImage + 1} / {images.length}
                </span>
              </div>

              <Button
                variant="ghost"
                size="icon"
                className="text-white/50 hover:text-white hover:bg-white/10 rounded-full w-14 h-14"
                onClick={(e) => { e.stopPropagation(); handleNext(); }}
              >
                <ChevronRight className="w-8 h-8" />
              </Button>
            </div>

            {/* Selected Image */}
            <motion.div
              className="relative w-full h-[70vh] max-w-6xl px-8"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              key={selectedImage}
            >
              <Image
                src={images[selectedImage].src}
                alt={images[selectedImage].alt}
                fill
                className="object-contain"
                priority
              />
            </motion.div>
            
            {/* Image Detail */}
            <div className="absolute top-12 left-1/2 -translate-x-1/2 text-center">
                <h2 className="text-white text-3xl font-display font-bold">{images[selectedImage].alt}</h2>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}