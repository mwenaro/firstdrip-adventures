"use client";
import React, { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/ToastProvider";

export const LeadCapture: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const toast = useToast();

  // capture utm params once on mount
  const [utm, setUtm] = useState<{ utm_source?: string; utm_campaign?: string }>({});
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      setUtm({ utm_source: params.get("utm_source") || undefined, utm_campaign: params.get("utm_campaign") || undefined });
    } catch (e) {
      // ignore in SSR
    }
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return toast.addToast("Please enter a valid email", "error");
    setLoading(true);
    try {
      const payload = { name, email, source: "hero-lead", ...utm };
      const res = await fetch("/api/v1/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.error || "Failed to submit");
      }
      setName("");
      setEmail("");
      toast.addToast("Thanks — we\'ll send special offers to your email.", "success");
    } catch (err: any) {
      // eslint-disable-next-line no-console
      console.error(err);
      toast.addToast("Unable to sign you up. Please try again later.", "error");
    } finally {
      setLoading(false);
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
      <Button type="submit" className="whitespace-nowrap bg-yellow-500 hover:bg-yellow-600" disabled={loading}>
        {loading ? "Sending..." : "Get Offers"}
      </Button>
    </form>
  );
};
