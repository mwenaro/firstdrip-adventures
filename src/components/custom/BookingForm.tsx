"use client";
import { useEffect, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { bookingSchema, BookingFormData } from "@/schemas/bookingSchema";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Swal from "sweetalert2";
import PhoneInput from "react-phone-number-input";
import "react-phone-number-input/style.css";
import { motion, AnimatePresence } from "motion/react";

import {
  Calendar,
  User,
  Mail,
  Info,
  Phone,
  Globe,
  Clock,
  Compass,
  Send,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";

import { TouristDestination } from "@/data/touristDestinations";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { countriesList as countries } from "@/data/countryList";
import { Textarea } from "@/components/ui/textarea";

export interface BookingFormProps {
  destination?: TouristDestination;
}

const FieldLabel = ({ icon: Icon, label }: { icon: any; label: string }) => (
  <label className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-foreground/80 dark:text-muted-foreground mb-2 ml-1">
    <Icon className="w-3 h-3 text-primary dark:text-accent" />
    {label}
  </label>
);

const inputClasses = "h-14 rounded-2xl bg-background/50 border-border/50 focus:border-accent focus:ring-accent/20 transition-all text-base px-5";

const steps = [
  { id: 1, title: "Personal Details" },
  { id: 2, title: "Contact Info" },
  { id: 3, title: "Trip Details" }
];

export const BookingForm: React.FC<BookingFormProps> = ({ destination }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const {
    control,
    handleSubmit,
    register,
    trigger,
    formState: { errors },
  } = useForm<BookingFormData>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      name: "",
      gender: "",
      tel: "",
      citizenship: "",
      travelDate: new Date(),
      numOfDays: "1",
      email: "",
      specialRequest: "",
    },
    mode: "onTouched"
  });

  const nextStep = async () => {
    let fieldsToValidate: any = [];
    if (currentStep === 1) fieldsToValidate = ['name', 'gender', 'citizenship'];
    if (currentStep === 2) fieldsToValidate = ['email', 'tel'];
    if (currentStep === 3) fieldsToValidate = ['travelDate', 'numOfDays'];

    const isStepValid = await trigger(fieldsToValidate);
    if (isStepValid) {
      setCurrentStep((prev) => Math.min(prev + 1, 3));
    }
  };

  const prevStep = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
  };

  const onSubmit = async (data: BookingFormData) => {
    const result = await Swal.fire({
      title: "Confirm Your Reservation",
      html: `
        <div style="text-align:left; font-size:14px; line-height:2">
          <p><strong>Destination:</strong> ${destination?.name || "Custom Journey"}</p>
          <p><strong>Guest:</strong> ${data.name}</p>
          <p><strong>Departure:</strong> ${data.travelDate.toLocaleDateString()}</p>
          <p><strong>Duration:</strong> ${data.numOfDays} days</p>
          <p><strong>Contact:</strong> ${data.email}</p>
        </div>
      `,
      icon: "info",
      showCancelButton: true,
      confirmButtonText: "Confirm Reservation",
      cancelButtonText: "Review Details",
      confirmButtonColor: "hsl(var(--accent))",
    });

    if (result.isConfirmed) {
      try {
        const response = await fetch("/api/v1/tour-booking", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        });

        if (!response.ok) throw new Error("Failed to submit booking");

        Swal.fire({
          title: "Reservation Confirmed!",
          text: "Your bespoke journey has been reserved. Our concierge will contact you within 24 hours.",
          icon: "success",
          confirmButtonColor: "hsl(var(--accent))",
        });
      } catch (error: any) {
        console.error(error.message);
        Swal.fire({
          title: "Submission Error",
          text: "There was a problem submitting your reservation. Please try again or contact us directly.",
          icon: "error",
        });
      }
    }
  };

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[120px] -translate-y-1/3 translate-x-1/3 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px] translate-y-1/3 -translate-x-1/3 pointer-events-none" />

      <div className="container mx-auto px-6 py-24 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-16 items-start max-w-6xl mx-auto">

          {/* Left: Context */}
          <div className="lg:col-span-2 space-y-10">
            <div>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 text-primary dark:text-accent font-bold uppercase tracking-[0.3em] text-[10px] mb-6"
              >
                <Compass className="w-4 h-4" />
                Expedition Reservation
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground leading-tight"
              >
                Reserve Your <span className="text-primary dark:text-accent italic font-normal">
                  {destination?.name || "Journey"}
                </span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-foreground/80 dark:text-muted-foreground text-lg mt-6 leading-relaxed italic font-light"
              >
                &ldquo;A reservation with FirstDrip is the first brushstroke of your most
                unforgettable narrative.&rdquo;
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-6 hidden md:block"
            >
              {[
                { icon: CheckCircle2, text: "Personalized itinerary within 24 hours" },
                { icon: CheckCircle2, text: "Flexible date changes at no extra cost" },
                { icon: CheckCircle2, text: "Dedicated concierge from confirmation to return" },
                { icon: CheckCircle2, text: "100% secure, private reservation data" },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4">
                  <item.icon className="w-5 h-5 text-primary dark:text-accent shrink-0" />
                  <span className="text-sm text-foreground/80 dark:text-muted-foreground">{item.text}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3"
          >
            {isMounted ? (
              <div className="bg-card/40 backdrop-blur-xl border border-border/50 rounded-[40px] p-8 md:p-12 shadow-2xl relative overflow-hidden flex flex-col min-h-[600px]">
                
                {/* Progress Bar */}
              <div className="mb-8">
                <div className="flex justify-between items-center mb-3 px-1">
                  {steps.map((step) => (
                    <div key={step.id} className={`text-[10px] font-bold uppercase tracking-widest transition-colors ${currentStep >= step.id ? 'text-primary dark:text-accent' : 'text-muted-foreground/30'}`}>
                      {step.id}. <span className="hidden sm:inline-block">{step.title}</span>
                    </div>
                  ))}
                </div>
                <div className="h-1.5 bg-background/50 rounded-full overflow-hidden border border-border/50">
                  <motion.div 
                    className="h-full bg-primary dark:bg-accent"
                    initial={{ width: '0%' }}
                    animate={{ width: `${((currentStep - 1) / 2) * 100}%` }}
                    transition={{ duration: 0.4, ease: "easeInOut" }}
                  />
                </div>
              </div>

              <div className="relative flex-1">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, x: 10, filter: "blur(4px)" }}
                    animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, x: -10, filter: "blur(4px)" }}
                    transition={{ duration: 0.3 }}
                    className="w-full absolute top-0 left-0"
                  >
                    {/* Step 1: Personal Details */}
                    {currentStep === 1 && (
                      <div className="space-y-6">
                        <div>
                          <FieldLabel icon={User} label="Full Name" />
                          <Input
                            type="text"
                            {...register("name")}
                            placeholder="E.g. Alexander Thornton"
                            className={inputClasses}
                          />
                          {errors.name && (
                            <motion.span initial={{opacity:0, y:-5}} animate={{opacity:1, y:0}} className="text-xs text-destructive mt-1 ml-1 block">{errors.name.message}</motion.span>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                          <div>
                            <FieldLabel icon={User} label="Gender" />
                            <Controller
                              name="gender"
                              control={control}
                              render={({ field }) => (
                                <Select onValueChange={field.onChange} value={field.value}>
                                  <SelectTrigger className={`${inputClasses} w-full`} aria-label="Gender">
                                    <SelectValue placeholder="Select Gender" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="male">Male</SelectItem>
                                    <SelectItem value="female">Female</SelectItem>
                                  </SelectContent>
                                </Select>
                              )}
                            />
                            {errors.gender && (
                              <motion.span initial={{opacity:0, y:-5}} animate={{opacity:1, y:0}} className="text-xs text-destructive mt-1 ml-1 block">{errors.gender.message}</motion.span>
                            )}
                          </div>
                          
                          <div>
                            <FieldLabel icon={Globe} label="Citizenship" />
                            <Controller
                              name="citizenship"
                              control={control}
                              render={({ field }) => (
                                <Select onValueChange={field.onChange} value={field.value}>
                                  <SelectTrigger className={`${inputClasses} w-full`} aria-label="Citizenship">
                                    <SelectValue placeholder="Select Country" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    {Object.entries(countries).map(([code, name]) => (
                                      <SelectItem key={code} value={name}>
                                        {name}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                              )}
                            />
                            {errors.citizenship && (
                              <motion.span initial={{opacity:0, y:-5}} animate={{opacity:1, y:0}} className="text-xs text-destructive mt-1 ml-1 block">{errors.citizenship.message}</motion.span>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Step 2: Contact Info */}
                    {currentStep === 2 && (
                      <div className="space-y-6">
                        <div>
                          <FieldLabel icon={Mail} label="Email Address" />
                          <Input
                            type="email"
                            {...register("email")}
                            placeholder="alex@narrative.com"
                            className={inputClasses}
                          />
                          {errors.email && (
                            <motion.span initial={{opacity:0, y:-5}} animate={{opacity:1, y:0}} className="text-xs text-destructive mt-1 ml-1 block">{errors.email.message}</motion.span>
                          )}
                        </div>

                        <div>
                          <FieldLabel icon={Phone} label="Phone Number" />
                          <Controller
                            name="tel"
                            control={control}
                            render={({ field }) => (
                              <PhoneInput
                                {...field}
                                international
                                defaultCountry="KE"
                                placeholder="Enter phone number"
                                className="flex h-14 w-full rounded-2xl border border-border/50 bg-background/50 px-5 text-base transition-all focus-within:border-accent focus-within:ring-1 focus-within:ring-accent/20"
                              />
                            )}
                          />
                          {errors.tel && (
                            <motion.span initial={{opacity:0, y:-5}} animate={{opacity:1, y:0}} className="text-xs text-destructive mt-1 ml-1 block">{errors.tel.message}</motion.span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Step 3: Trip Details */}
                    {currentStep === 3 && (
                      <div className="space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <FieldLabel icon={Calendar} label="Departure Date" />
                            <Controller
                              name="travelDate"
                              control={control}
                              render={({ field }) => (
                                <div className="h-14 w-full flex items-center rounded-2xl border border-border/50 bg-background/50 px-5 transition-all focus-within:border-accent">
                                  <DatePicker
                                    selected={field.value}
                                    onChange={(date) => field.onChange(date)}
                                    placeholderText="Select Date"
                                    className="w-full bg-transparent text-base outline-none"
                                    minDate={new Date()}
                                  />
                                </div>
                              )}
                            />
                            {errors.travelDate && (
                              <motion.span initial={{opacity:0, y:-5}} animate={{opacity:1, y:0}} className="text-xs text-destructive mt-1 ml-1 block">{errors.travelDate.message}</motion.span>
                            )}
                          </div>

                          <div>
                            <FieldLabel icon={Clock} label="Duration (Days)" />
                            <Input
                              type="number"
                              min={1}
                              {...register("numOfDays")}
                              placeholder="7"
                              className={inputClasses}
                            />
                            {errors.numOfDays && (
                              <motion.span initial={{opacity:0, y:-5}} animate={{opacity:1, y:0}} className="text-xs text-destructive mt-1 ml-1 block">{errors.numOfDays.message}</motion.span>
                            )}
                          </div>
                        </div>

                        <div>
                          <FieldLabel icon={Info} label="Special Requests & Vision" />
                          <Textarea
                            {...register("specialRequest")}
                            placeholder="Share any special requirements, dietary needs, or the experience you're dreaming of..."
                            rows={4}
                            className="rounded-2xl bg-background/50 border-border/50 focus:border-accent focus:ring-accent/20 transition-all text-base p-5 resize-none"
                          />
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Navigation Buttons */}
              <div className="flex gap-4 mt-auto pt-6 border-t border-border/50 relative z-10 w-full">
                {currentStep > 1 && (
                  <Button 
                    variant="outline" 
                    onClick={prevStep}
                    className="h-14 rounded-2xl px-6 border-border/50 hover:bg-background/50"
                  >
                    <ChevronLeft className="w-4 h-4 mr-2" /> Back
                  </Button>
                )}
                {currentStep < 3 ? (
                  <Button 
                    onClick={nextStep}
                    className="flex-1 h-14 rounded-2xl bg-foreground text-background hover:bg-foreground/90 transition-all font-bold uppercase tracking-widest group"
                  >
                    Next Step <ChevronRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit(onSubmit)}
                    className="flex-1 h-14 rounded-2xl bg-accent text-accent-foreground hover:bg-foreground hover:text-white transition-all font-bold uppercase tracking-widest group shadow-xl hover:shadow-accent/20"
                  >
                    Confirm
                    <Send className="ml-3 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                )}
              </div>
              
              <p className="text-center text-[10px] text-foreground/40 dark:text-muted-foreground/50 uppercase tracking-widest mt-6">
                Secure &bull; Private &bull; No commitment until confirmed
              </p>

            </div>
            ) : (
              <div className="bg-card/40 backdrop-blur-xl border border-border/50 rounded-[40px] p-8 md:p-12 shadow-2xl flex items-center justify-center min-h-[600px]">
                <div className="w-8 h-8 rounded-full border-4 border-accent border-t-transparent animate-spin"></div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

