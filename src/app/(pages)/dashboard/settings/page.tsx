"use client";
import React from "react";
import PageLayout from "@/components/u-dashboard/PageLayout";

export default function Page() {
  return (
    <PageLayout title="Settings" breadcrumbs={[{ label: "Dashboard", href: "/dashboard" }, { label: "Settings" }] }>
      <div className="bg-white rounded shadow p-6 max-w-2xl">
        <h2 className="text-lg font-semibold">Settings</h2>
        <div className="mt-4 space-y-4 text-sm text-slate-600">
          <div>
            <div className="font-medium">Notification Preferences</div>
            <div className="mt-1">Manage how you receive notifications and email alerts.</div>
          </div>

          <div>
            <div className="font-medium">Account Security</div>
            <div className="mt-1">Change password, enable two-factor authentication, and manage sessions.</div>
          </div>

          <div>
            <div className="font-medium">Integrations</div>
            <div className="mt-1">Configure connected services like Stripe, mailing providers, etc.</div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
