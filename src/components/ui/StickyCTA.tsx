"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { LeadModal } from "@/components/ui/LeadModal";

export const StickyCTA: React.FC = () => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-r from-blue-600 to-blue-500 text-white p-3 shadow-lg md:hidden">
        <div className="container mx-auto px-4 flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold">Ready for your next adventure?</div>
            <div className="text-xs">Exclusive offers — book now</div>
          </div>
          <div>
            <Button className="bg-yellow-400 text-black" onClick={() => setOpen(true)}>Get Offers</Button>
          </div>
        </div>
      </div>
      <LeadModal open={open} onClose={() => setOpen(false)} />
    </>
  );
};
