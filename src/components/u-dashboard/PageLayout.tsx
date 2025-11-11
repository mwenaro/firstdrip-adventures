"use client";
import React from "react";

type Breadcrumb = { label: string; href?: string };

export default function PageLayout({
  title,
  subtitle,
  breadcrumbs,
  children,
}: {
  title: string;
  subtitle?: string;
  breadcrumbs?: Breadcrumb[];
  children: React.ReactNode;
}) {
  return (
    <div className="p-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          {breadcrumbs && (
            <nav className="text-sm text-slate-500 mb-1">
              {breadcrumbs.map((b, i) => (
                <span key={i}>
                  {b.href ? (
                    <a href={b.href} className="text-blue-600 hover:underline">
                      {b.label}
                    </a>
                  ) : (
                    <span>{b.label}</span>
                  )}
                  {i < (breadcrumbs?.length || 0) - 1 && <span className="mx-2">/</span>}
                </span>
              ))}
            </nav>
          )}

          <h1 className="text-2xl font-bold">{title}</h1>
          {subtitle && <p className="text-sm text-slate-500 mt-1">{subtitle}</p>}
        </div>
      </div>

      <div>{children}</div>
    </div>
  );
}
