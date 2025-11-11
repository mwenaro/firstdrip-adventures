"use client";
import React, { useEffect } from "react";
import PageLayout from "@/components/u-dashboard/PageLayout";
import Table from "@/components/u-dashboard/Table";
import TableSearch from "@/components/u-dashboard/TableSearch";
import { useMessageStore } from "@/lib/stores/messageStore";

export default function Page() {
  const { messages, fetchMessages } = useMessageStore();

  useEffect(() => {
    fetchMessages();
  }, [fetchMessages]);

  const columns = [
    { header: "Name", accessor: "name" },
    { header: "Email", accessor: "email" },
    { header: "Message", accessor: "message" },
    { header: "Created", accessor: "createdAt" },
  ];

  return (
    <PageLayout title="Messages" breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Messages" }] }>
      <div className="flex items-center justify-between mb-4">
        <div />
        <TableSearch />
      </div>

      <div className="overflow-x-auto bg-white rounded shadow p-4">
        <Table
          columns={columns}
          data={messages}
          renderRow={(m: any) => (
            <tr key={m._id} className="hover:bg-slate-50">
              <td className="p-2 border">{m.name || "-"}</td>
              <td className="p-2 border">{m.email || "-"}</td>
              <td className="p-2 border">{m.message || m.subject || "-"}</td>
              <td className="p-2 border">{m.createdAt ? new Date(m.createdAt).toLocaleString() : "-"}</td>
            </tr>
          )}
        />
      </div>
    </PageLayout>
  );
}
