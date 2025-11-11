"use client";
import React from "react";
import PageLayout from "@/components/u-dashboard/PageLayout";
import { signOut } from "next-auth/react";

export default function Page() {
  return (
    <PageLayout title="Logout" breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Logout" }] }>
      <div className="p-6">
        <h1 className="text-2xl font-semibold">Logout</h1>
        <p className="mt-2 text-gray-600">Click the button below to sign out.</p>
        <div className="mt-4">
          <button
            onClick={() => signOut({ callbackUrl: "/" })}
            className="px-4 py-2 bg-red-600 text-white rounded"
          >
            Sign out
          </button>
        </div>
      </div>
    </PageLayout>
  );
}

