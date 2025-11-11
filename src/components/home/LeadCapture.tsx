"use client";
import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const LeadCapture: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("loading");
    try {
      const res = await fetch("/api/v1/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });
      if (!res.ok) throw new Error("Failed to submit");
      setStatus("success");
      setName("");
      setEmail("");
      // auto-hide success after 4s
      setTimeout(() => setStatus("idle"), 4000);
    } catch (err) {
      // eslint-disable-next-line no-console
      console.error(err);
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="mx-auto max-w-xl flex flex-col sm:flex-row items-center gap-3">
      <Input
        placeholder="Your name (optional)"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="flex-1"
        name="lead_name"
      />
      <Input
        placeholder="Enter your email to get special offers"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="flex-1"
        name="lead_email"
        required
        type="email"
      />
      <Button type="submit" className="whitespace-nowrap bg-yellow-500 hover:bg-yellow-600">
        {status === "loading" ? "Sending..." : status === "success" ? "Sent" : "Get Offers"}
      </Button>

      {status === "error" && (
        <p className="text-red-500 text-sm mt-2">Unable to sign you up. Please try again later.</p>
      )}

      {status === "success" && (
        <div className="mt-3 w-full text-center">
          <div className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full shadow-sm">
            Thanks — we&apos;ll send special offers to your email.
          </div>
        </div>
      )}
    </form>
  );
};
