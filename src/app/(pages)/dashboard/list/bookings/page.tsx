"use client";
import React, { useEffect } from "react";
import PageLayout from "@/components/u-dashboard/PageLayout";
import Table from "@/components/u-dashboard/Table";
import TableSearch from "@/components/u-dashboard/TableSearch";
import { useTourBookingStore } from "@/lib/stores/tourBookingStore";

export default function Page() {
  const { tourBookings, fetchTourBookings } = useTourBookingStore();

  useEffect(() => {
    fetchTourBookings();
  }, [fetchTourBookings]);

  const columns = [
    { header: "Name", accessor: "name" },
    { header: "Email", accessor: "email" },
    { header: "Travel Date", accessor: "travelDate" },
    { header: "Amount", accessor: "totalAmount" },
    { header: "Status", accessor: "tourStatus" },
  ];

  return (
    <PageLayout title="Bookings" breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Bookings" }] }>
      <div className="flex items-center justify-between mb-4">
        <div />
        <TableSearch />
      </div>

      <div className="overflow-x-auto bg-white rounded shadow p-4">
        <Table
          columns={columns}
          data={tourBookings}
          renderRow={(b: any) => (
            <tr key={b._id} className="hover:bg-slate-50">
              <td className="p-2 border">{b.name || "-"}</td>
              <td className="p-2 border">{b.email || "-"}</td>
              <td className="p-2 border">{b.travelDate ? new Date(b.travelDate).toLocaleDateString() : "-"}</td>
              <td className="p-2 border">{b.totalAmount ?? 0}</td>
              <td className="p-2 border">{b.tourStatus || "-"}</td>
            </tr>
          )}
        />
      </div>
    </PageLayout>
  );
}
