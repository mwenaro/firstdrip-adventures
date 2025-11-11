"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const StickyCTA: React.FC = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 bg-gradient-to-r from-blue-600 to-blue-500 text-white p-3 shadow-lg md:hidden">
      <div className="container mx-auto px-4 flex items-center justify-between">
        <div>
          <div className="text-sm font-semibold">Ready for your next adventure?</div>
          <div className="text-xs">Exclusive offers — book now</div>
        </div>
        <div>
          <Link href="/booking">
            <Button className="bg-yellow-400 text-black">Book Now</Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
