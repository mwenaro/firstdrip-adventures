"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { LeadCapture } from "@/components/home/LeadCapture";

export const LeadModal: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center">
      <div className="absolute inset-0 bg-black opacity-40" onClick={onClose} />
      <div className="relative bg-white rounded-lg p-6 z-10 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-semibold">Get exclusive offers</h3>
          <Button variant="ghost" onClick={onClose}>Close</Button>
        </div>
        <LeadCapture />
      </div>
    </div>
  );
};
