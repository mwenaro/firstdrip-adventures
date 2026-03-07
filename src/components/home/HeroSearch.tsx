"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "next/navigation";
import { kenyaTouristDestinations } from "@/data/touristDestinations";

export const HeroSearch: React.FC = () => {
  const [destination, setDestination] = useState("");
  const [guests, setGuests] = useState(2);
  const [startDate, setStartDate] = useState<string | undefined>(undefined);
  const [endDate, setEndDate] = useState<string | undefined>(undefined);
  const [error, setError] = useState<string | null>(null);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const router = useRouter();

  const handleSearch = (e?: React.FormEvent) => {
    e?.preventDefault();
    setError(null);
    if (!destination) return setError("Please enter a destination");
    if (startDate && endDate && new Date(endDate) < new Date(startDate)) {
      return setError("End date cannot be before start date");
    }

    const params = new URLSearchParams({ destination, guests: String(guests) });
    if (startDate) params.set("startDate", startDate);
    if (endDate) params.set("endDate", endDate);
    router.push(`/packages?${params.toString()}`);
  };

  const handleDestinationChange = (value: string) => {
    setDestination(value);
    if (!value) return setSuggestions([]);
    const q = value.toLowerCase();
    const matches = kenyaTouristDestinations
      .map((d) => d.name)
      .filter((n) => n.toLowerCase().includes(q))
      .slice(0, 6);
    setSuggestions(matches);
  };

  return (
    <form onSubmit={handleSearch} className="mt-6 flex flex-col sm:flex-row gap-3 items-center justify-center">
      <div className="relative w-full sm:w-80">
        <Input
        placeholder="Where do you want to go? (e.g. Maasai Mara)"
        value={destination}
        onChange={(e) => handleDestinationChange(e.target.value)}
        className="w-full sm:w-80"
        name="destination"
      />
      {suggestions.length > 0 && (
        <ul className="absolute left-0 right-0 bg-white shadow rounded mt-1 z-50 max-h-44 overflow-auto">
          {suggestions.map((s) => (
            <li
              key={s}
              className="px-3 py-2 hover:bg-muted cursor-pointer"
              onClick={() => {
                setDestination(s);
                setSuggestions([]);
              }}
            >
              {s}
            </li>
          ))}
        </ul>
      )}
      </div>

      {/* start / end dates (lightweight native inputs) */}
      <input
        type="date"
        value={startDate || ""}
        onChange={(e) => setStartDate(e.target.value || undefined)}
        className="border rounded px-2 py-1 w-40"
        aria-label="Start date"
      />

      <input
        type="date"
        value={endDate || ""}
        onChange={(e) => setEndDate(e.target.value || undefined)}
        className="border rounded px-2 py-1 w-40"
        aria-label="End date"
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

      <Button type="submit" className="bg-accent text-accent-foreground hover:opacity-90">Search Packages</Button>
      {error && <div className="text-red-500 text-sm mt-2">{error}</div>}
    </form>
  );
};
