"use client";
import React, { useEffect, useState } from "react";

export default function LeadsWidget() {
  const [leads, setLeads] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLoading(true);
    fetch("/api/v1/leads/list")
      .then((r) => r.json())
      .then((b) => {
        if (b?.ok) setLeads(b.leads || []);
      })
      .catch((e) => console.error(e))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="p-4 border rounded bg-white">
      <h3 className="text-lg font-medium">Leads</h3>
      <p className="text-3xl font-bold mt-2">{loading ? "..." : leads.length}</p>
      <p className="text-sm text-slate-500">Recent leads (last 100)</p>
      <div className="mt-3">
        <a href="/api/v1/leads/list" target="_blank" rel="noreferrer" className="text-sm text-blue-600 underline">Open raw list</a>
      </div>
    </div>
  );
}
