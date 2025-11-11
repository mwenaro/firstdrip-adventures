"use client";
import React from "react";
import PageLayout from "@/components/u-dashboard/PageLayout";
import Table from "@/components/u-dashboard/Table";

const sampleVisitors = [
  { _id: "1", name: "John Doe", visitedAt: new Date().toISOString(), source: "Website" },
  { _id: "2", name: "Jane Smith", visitedAt: new Date().toISOString(), source: "Referral" },
];

export default function Page() {
  const columns = [
    { header: "Name", accessor: "name" },
    { header: "Visited At", accessor: "visitedAt" },
    { header: "Source", accessor: "source" },
  ];

  return (
    <PageLayout title="Visitors" breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Visitors" }] }>
      <div className="overflow-x-auto bg-white rounded shadow p-4">
        <Table
          columns={columns}
          data={sampleVisitors}
          renderRow={(v: any) => (
            <tr key={v._id} className="hover:bg-slate-50">
              <td className="p-2 border">{v.name}</td>
              <td className="p-2 border">{new Date(v.visitedAt).toLocaleString()}</td>
              <td className="p-2 border">{v.source}</td>
            </tr>
          )}
        />
      </div>
    </PageLayout>
  );
}
