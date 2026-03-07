"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { LeadModal } from "@/components/ui/LeadModal";

export const StickyCTA: React.FC = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-primary text-primary-foreground border-t border-border p-3 shadow-lg md:hidden">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold">Ready for your next adventure?</div>
            <div className="text-xs text-muted-foreground">Exclusive offers — book now</div>
          </div>
          <Button className="bg-accent text-accent-foreground hover:opacity-90 shrink-0" onClick={() => setOpen(true)}>Get Offers</Button>
        </div>
      </div>
      <LeadModal open={open} onClose={() => setOpen(false)} />
    </>
  );
};
