import React from "react";
import { dbConnect } from "@/libs/mongoose/dbCon";
import { Lead } from "@/models/Lead";
import PageLayout from "@/components/u-dashboard/PageLayout";

export default async function LeadsPage({ searchParams }: { searchParams?: { page?: string } }) {
  const page = parseInt((searchParams?.page as string) || "1", 10) || 1;
  const limit = 50;
  const skip = (page - 1) * limit;

  await dbConnect();
  const [leads, total] = await Promise.all([
    Lead.find().sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    Lead.countDocuments(),
  ]);

  const totalPages = Math.ceil(total / limit) || 1;

  return (
    <PageLayout title="Leads" breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Leads" }]}>
      <div className="flex items-center justify-between mb-6">
        <div></div>
        <div className="text-sm text-slate-600">Total: {total}</div>
      </div>

      <div className="overflow-x-auto bg-white rounded shadow">
        <table className="w-full table-auto">
          <thead>
            <tr className="text-left bg-slate-50">
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Email</th>
              <th className="p-2 border">Opt-in</th>
              <th className="p-2 border">Source</th>
              <th className="p-2 border">UTM</th>
              <th className="p-2 border">Created</th>
            </tr>
          </thead>
          <tbody>
            {leads.map((l: any) => (
              <tr key={l._id} className="hover:bg-slate-50">
                <td className="p-2 border">{l.name || "-"}</td>
                <td className="p-2 border">{l.email}</td>
                <td className="p-2 border">{l.opt_in ? "Yes" : "No"}</td>
                <td className="p-2 border">{l.source || "-"}</td>
                <td className="p-2 border">{l.utm_source || "-"} {l.utm_campaign ? ` / ${l.utm_campaign}` : ""}</td>
                <td className="p-2 border">{new Date(l.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div>
          Page {page} of {totalPages}
        </div>
        <div className="space-x-2">
          {page > 1 && (
            <a href={`?page=${page - 1}`} className="text-sm px-3 py-1 bg-slate-200 rounded">Prev</a>
          )}
          {page < totalPages && (
            <a href={`?page=${page + 1}`} className="text-sm px-3 py-1 bg-slate-200 rounded">Next</a>
          )}
        </div>
      </div>
    </PageLayout>
  );
}
