"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Mail, 
  Phone, 
  MapPin, 
  Send, 
  MessageSquare, 
  Navigation, 
  Clock, 
  ChevronRight,
  Globe,
  Sparkles
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ContactPage() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic for form submission would go here
    console.log("Form submitted:", formState);
    alert("Thank you for reaching out! Our travel designers will contact you soon.");
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Cinematic Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1547471080-7cb2ac647081?q=80&w=2065&auto=format&fit=crop')] bg-cover bg-center bg-no-repeat">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-center gap-2 text-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-6"
          >
            <Navigation className="w-4 h-4" />
            Contact Our Concierge
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-display font-bold text-white mb-6 uppercase tracking-tight"
          >
            Start Your <span className="text-accent italic font-normal">Narrative</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-white drop-shadow-lg dark:text-white/80 dark:drop-shadow-none text-lg md:text-xl max-w-2xl mx-auto italic font-light font-display"
          >
            Our travel designers are ready to weave your dreams into a bespoke East African expedition.
          </motion.p>
        </div>
        
        {/* Decorative Savanna Line */}
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-accent/30 to-transparent" />
      </section>

      {/* Contact Content Grid */}
      <section className="py-24 relative z-10 -mt-12">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Column: Form */}
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-7 bg-card/40 backdrop-blur-xl border border-border/50 rounded-[40px] p-8 md:p-12 shadow-2xl"
            >
              <div className="mb-12">
                <h2 className="text-3xl font-display font-bold text-foreground mb-4">Send a Message</h2>
                <p className="text-muted-foreground italic">Tell us about your ideal journey, and we'll handle the rest.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-primary/40 dark:text-accent/40 ml-4">Full Name</label>
                    <Input 
                      placeholder="e.g. Alexander Mitchell" 
                      className="h-14 rounded-2xl bg-background/50 border-border/50 focus:border-accent transition-all pl-6"
                      value={formState.name}
                      onChange={(e) => setFormState({...formState, name: e.target.value})}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black uppercase tracking-widest text-primary/40 dark:text-accent/40 ml-4">Email Address</label>
                    <Input 
                      type="email"
                      placeholder="e.g. alex@voyage.com" 
                      className="h-14 rounded-2xl bg-background/50 border-border/50 focus:border-accent transition-all pl-6"
                      value={formState.email}
                      onChange={(e) => setFormState({...formState, email: e.target.value})}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-primary/40 dark:text-accent/40 ml-4">Subject</label>
                  <Input 
                    placeholder="e.g. 14 Days Luxury Safari Inquiry" 
                    className="h-14 rounded-2xl bg-background/50 border-border/50 focus:border-accent transition-all pl-6"
                    value={formState.subject}
                    onChange={(e) => setFormState({...formState, subject: e.target.value})}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-primary/40 dark:text-accent/40 ml-4">Your Vision</label>
                  <Textarea 
                    placeholder="Share the details of your dream adventure..." 
                    className="min-h-[200px] rounded-[32px] bg-background/50 border-border/50 focus:border-accent transition-all p-6"
                    value={formState.message}
                    onChange={(e) => setFormState({...formState, message: e.target.value})}
                    required
                  />
                </div>

                <div className="pt-4">
                  <Button type="submit" className="h-16 px-12 rounded-full bg-accent text-accent-foreground hover:bg-foreground hover:text-white transition-all text-sm font-bold uppercase tracking-[0.2em] shadow-xl hover:shadow-accent/20 w-full md:w-auto">
                    Dispatch Message
                    <Send className="w-4 h-4 ml-3" />
                  </Button>
                </div>
              </form>
            </motion.div>

            {/* Right Column: Info & Map */}
            <div className="lg:col-span-5 space-y-8">
              
              {/* Contact Cards */}
              <motion.div 
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="grid sm:grid-cols-2 gap-6"
              >
                <div className="bg-card/40 backdrop-blur-md border border-border/50 p-8 rounded-3xl hover:bg-primary/5 dark:hover:bg-accent/5 transition-all group">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-primary/40 dark:text-accent/40 mb-2">Electronic Mail</h4>
                  <p className="text-sm font-bold text-foreground">concierge@firstdrip.com</p>
                </div>

                <div className="bg-card/40 backdrop-blur-md border border-border/50 p-8 rounded-3xl hover:bg-primary/5 dark:hover:bg-accent/5 transition-all group">
                  <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform">
                    <Phone className="w-5 h-5" />
                  </div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-primary/40 dark:text-accent/40 mb-2">Direct Line</h4>
                  <p className="text-sm font-bold text-foreground">+254 (0) 712 345 678</p>
                </div>
              </motion.div>

              {/* Office & Map */}
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-card/40 backdrop-blur-md border border-border/50 rounded-[40px] overflow-hidden shadow-xl"
              >
                <div className="p-8 md:p-10 border-b border-border/50">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-accent flex items-center justify-center text-accent-foreground shadow-lg shadow-accent/20">
                      <MapPin className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-accent mb-1">Our Sanctuary</h4>
                      <p className="text-xl font-display font-bold text-foreground">Karen Office Park, Nairobi</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6 text-[11px] font-bold uppercase tracking-widest text-muted-foreground/60">
                    <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-accent/50" />
                        Mon - Fri: 08:00 - 18:00
                    </div>
                  </div>
                </div>

                {/* Google Map Implementation */}
                <div className="h-[350px] w-full grayscale contrast-125 opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-1000">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15954.764516336336!2d36.7026364!3d-1.3415951!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f05634e565985%3A0xc6cb5a1f6888ef39!2sKaren%20Office%20Park!5e0!3m2!1sen!2ske!4v1709848384211!5m2!1sen!2ske" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen={true} 
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                  ></iframe>
                </div>
              </motion.div>

              {/* Trust Badge / Impact CTA */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="bg-accent/10 border border-accent/20 rounded-3xl p-8 flex items-center gap-6"
              >
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-background border-2 border-accent/20 flex items-center justify-center text-accent overflow-hidden">
                      <img src={`https://i.pravatar.cc/150?u=${i}`} alt="Specialist" className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
                <div>
                  <h5 className="text-[10px] font-black uppercase tracking-widest text-accent mb-1 flex items-center gap-2">
                    <Sparkles className="w-3 h-3" />
                    Specialist Online
                  </h5>
                  <p className="text-sm font-medium text-foreground/80 italic">Average response time: 2 hours</p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Tonal Background Decor */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="absolute top-[20%] right-[-10%] w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-[10%] left-[-5%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[100px]" />
      </div>
    </main>
  );
}
