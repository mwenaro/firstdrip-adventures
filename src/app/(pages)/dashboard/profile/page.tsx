"use client";
import React from "react";
import PageLayout from "@/components/u-dashboard/PageLayout";
import { useSession } from "next-auth/react";

export default function Page() {
  const { data: session } = useSession();

  return (
    <PageLayout title="Profile" breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Profile" }] }>
      <div className="bg-white rounded shadow p-6 max-w-xl">
        <h2 className="text-lg font-semibold">Account</h2>
        <div className="mt-4">
          <div className="text-sm text-slate-600">Name</div>
          <div className="font-medium">{session?.user?.name ?? "—"}</div>
        </div>

        <div className="mt-4">
          <div className="text-sm text-slate-600">Email</div>
          <div className="font-medium">{session?.user?.email ?? "—"}</div>
        </div>

        <p className="mt-4 text-sm text-slate-500">Manage your profile information and connected accounts here.</p>
      </div>
    </PageLayout>
  );
}
