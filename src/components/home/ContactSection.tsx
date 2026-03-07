"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { HttpService } from "@/lib/HttpService";
import Swal from "sweetalert2";
import { Mail, Phone, MapPin, MessageSquare, Send, Calendar } from "lucide-react";
import { FormEventHandler, useState } from "react";
import { motion } from "motion/react";

type UserDetails = {
  name: string;
  email: string;
  message: string;
};

export const ContactSection: React.FC = () => {
  const [userDetails, setUserDetails] = useState<UserDetails>({
    name: "",
    email: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const httpService = new HttpService('/api/v1/contact-form');

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    setUserDetails(prevDetails => ({ ...prevDetails, [e.target.name]: e.target.value }));
  }

  const handleSubmit: FormEventHandler<HTMLFormElement> = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await httpService.post('', userDetails);
      setUserDetails({ name: "", email: "", message: "" });
      Swal.fire({
        title: "Message Received!",
        text: "Your vision has been transmitted to our concierge team. We'll respond within 24 boutique hours.",
        icon: "success",
        confirmButtonColor: "hsl(43 96% 48%)",
      });
    } catch (error: any) {
      console.error(error.message);
      Swal.fire({
        title: "Transmission Failed",
        text: "We couldn't send your message. Please try again or contact us directly.",
        icon: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative py-24 md:py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          
          {/* Left: Information */}
          <div className="space-y-12">
            <div>
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="text-accent font-bold uppercase tracking-widest text-[10px] mb-4 flex items-center gap-2"
              >
                <div className="w-8 h-[1px] bg-accent" />
                Concierge Outreach
              </motion.div>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-4xl md:text-6xl font-display font-bold text-foreground leading-tight"
              >
                Begin Your <span className="text-accent italic font-normal">Narrative</span>
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-muted-foreground text-lg mt-6 leading-relaxed max-w-lg italic font-light"
              >
                &ldquo;Every great adventure begins with a single conversation. Our travel designers are ready to craft your specific story.&rdquo;
              </motion.p>
            </div>

            <div className="space-y-8">
              {[
                { icon: Mail, label: "Digital Correspondence", value: "concierge@firstdrip.com" },
                { icon: Phone, label: "Private Connection", value: "+254 (0) 712 345 678" },
                { icon: MapPin, label: "Global Studio", value: "Diani Beach, Kenya" }
              ].map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="flex items-start gap-6 group"
                >
                  <div className="p-4 rounded-2xl bg-accent/5 text-accent group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-500">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-1">{item.label}</div>
                    <div className="text-lg font-medium text-foreground">{item.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="absolute inset-0 bg-accent/5 rounded-[40px] blur-3xl -z-10" />
            <form 
              onSubmit={handleSubmit}
              className="bg-card/40 backdrop-blur-xl border border-border/50 p-10 md:p-14 rounded-[40px] shadow-2xl space-y-8"
            >
              <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-foreground/40 mb-4">
                <MessageSquare className="w-4 h-4" />
                Inquiry Form
              </div>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-black tracking-widest text-muted-foreground ml-1">Full Name</label>
                  <Input
                    placeholder="E.g. Alexander Thorne"
                    name="name"
                    value={userDetails.name}
                    required
                    onChange={handleChange}
                    className="h-16 rounded-2xl bg-background/50 border-border/50 focus:border-accent focus:ring-accent/20 transition-all text-base px-6"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-black tracking-widest text-muted-foreground ml-1">Email Portfolio</label>
                  <Input
                    placeholder="alex@narrative.com"
                    type="email"
                    name="email"
                    value={userDetails.email}
                    required
                    onChange={handleChange}
                    className="h-16 rounded-2xl bg-background/50 border-border/50 focus:border-accent focus:ring-accent/20 transition-all text-base px-6"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase font-black tracking-widest text-muted-foreground ml-1">Your Vision</label>
                  <Textarea
                    placeholder="Describe the adventure you've been dreaming of..."
                    rows={5}
                    name="message"
                    value={userDetails.message}
                    required
                    onChange={handleChange}
                    className="rounded-2xl bg-background/50 border-border/50 focus:border-accent focus:ring-accent/20 transition-all text-base p-6 resize-none"
                  />
                </div>
              </div>

              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-20 rounded-2xl bg-accent text-accent-foreground hover:bg-foreground hover:text-white transition-all text-sm font-bold uppercase tracking-[0.3em] group shadow-xl hover:shadow-accent/20 disabled:opacity-50"
              >
                {isSubmitting ? "Transmitting Vision..." : "Send to Concierge"}
                <Send className="ml-3 w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Button>
              
              <div className="pt-4 flex items-center justify-center gap-4 text-[10px] uppercase font-bold tracking-widest text-muted-foreground/50">
                <Calendar className="w-3 h-3" />
                Response within 24 Boutique Hours
              </div>
            </form>
          </motion.div>
        </div>
      </div>
      
      {/* Visual Accent */}
      <div className="absolute bottom-0 left-0 w-full h-[300px] bg-gradient-to-t from-accent/5 to-transparent pointer-events-none" />
    </section>
  );
};
