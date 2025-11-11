"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DatePicker } from "@/components/ui/datepicker";
import { useRouter } from "next/navigation";

export const HeroSearch: React.FC = () => {
  const [destination, setDestination] = useState("");
  const [guests, setGuests] = useState(2);
  const router = useRouter();

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!destination) return;
    const params = new URLSearchParams({ destination, guests: String(guests) });
    router.push(`/packages?${params.toString()}`);
  };

  return (
    <form onSubmit={handleSearch} className="mt-6 flex flex-col sm:flex-row gap-3 items-center justify-center">
      <Input
        placeholder="Where do you want to go? (e.g. Maasai Mara)"
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
        className="w-full sm:w-80"
        name="destination"
      />

      {/* lightweight guests input */}
      <Input
        placeholder="Guests"
        value={String(guests)}
        onChange={(e) => setGuests(Math.max(1, Number(e.target.value || 1)))}
        className="w-24"
        name="guests"
        type="number"
        min={1}
      />

      <Button type="submit" className="bg-blue-600 hover:bg-blue-700">Search Packages</Button>
    </form>
  );
};
