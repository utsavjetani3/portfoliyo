"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { User, Eye } from "lucide-react";

export function Header({
  userEmail,
  isDemoMode = false,
}: {
  userEmail: string;
  isDemoMode?: boolean;
}) {
  const pathname = usePathname();

  // Helper to map paths to human readable section names
  const getPageTitle = (path: string) => {
    if (path.includes("/leads")) return "Leads CRM & Contact Hub";
    if (path.includes("/projects")) return "Project Case Studies CMS";
    if (path.includes("/testimonials")) return "Client Testimonials Manager";
    if (path.includes("/resume")) return "Resume Management & Stats";
    if (path.includes("/settings")) return "Settings";
    return "Analytics Overview & Dashboard";
  };

  return (
    <header className="bg-white/80 border-b border-neutral-200 py-4 px-6 sm:px-8 flex items-center justify-between sticky top-0 backdrop-blur-md z-30 select-none">
      <div>
        <h2 className="text-lg font-bold text-neutral-800 tracking-tight">
          {getPageTitle(pathname)}
        </h2>
      </div>
      <div className="flex items-center gap-4">
        {/* Demo Mode Badge */}
        {isDemoMode && (
          <span className="text-[10px] uppercase font-extrabold tracking-wider px-2.5 py-1.5 rounded-xl bg-amber-500/10 text-amber-600 border border-amber-500/20 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping" />
            <span>Demo Mode</span>
          </span>
        )}

        {/* Live Site Preview Link */}
        <Link
          href="/"
          target="_blank"
          className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 bg-neutral-100 hover:bg-neutral-200 border border-neutral-200 rounded-xl text-xs font-semibold text-neutral-600 hover:text-neutral-900 transition-all animate-none"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>View Site</span>
        </Link>

        {/* Profile Card */}
        <div className="flex items-center gap-2.5 bg-neutral-100 border border-neutral-200 py-1.5 px-3 rounded-xl">
          <div className="w-6 h-6 rounded-full bg-indigo-600/10 flex items-center justify-center text-indigo-600">
            <User className="w-3.5 h-3.5" />
          </div>
          <span className="text-xs text-neutral-700 font-semibold hidden md:inline">
            {userEmail}
          </span>
          <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-indigo-600/10 text-indigo-600 border border-indigo-500/10">
            Admin
          </span>
        </div>
      </div>
    </header>
  );
}
