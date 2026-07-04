"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { signOut } from "next-auth/react";
import { useAppState } from "@/lib/store";
import {
  LayoutDashboard,
  Inbox,
  FolderKanban,
  FileText,
  MessageSquare,
  FileCode,
  LogOut,
  Menu,
  X,
  ExternalLink,
  Laptop
} from "lucide-react";

interface SidebarItem {
  name: string;
  href: string;
  icon: React.ComponentType<any>;
}

export function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { addToast } = useAppState();

  React.useEffect(() => {
    // Admin panel is light-themed only. Remove dark mode class from root html element.
    const hadDark = document.documentElement.classList.contains("dark");
    if (hadDark) {
      document.documentElement.classList.remove("dark");
    }

    return () => {
      // Restore dark mode class if it was present
      if (hadDark) {
        document.documentElement.classList.add("dark");
      }
    };
  }, []);

  const menuItems: SidebarItem[] = [
    { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { name: "Projects CMS", href: "/admin/projects", icon: FolderKanban },
    { name: "Resume CMS", href: "/admin/resume", icon: FileCode },
  ];

  const handleLogout = async () => {
    try {
      addToast("Logging out...", "info");
      await signOut({ redirectTo: "/" });
    } catch (error) {
      console.error("Logout error:", error);
      addToast("Failed to log out cleanly.", "error");
    }
  };

  const navContent = (
    <div className="flex flex-col h-full bg-white border-r border-neutral-200 p-4 w-64 shrink-0">
      {/* Brand Header */}
      <div className="flex items-center justify-between pb-6 mb-4 border-b border-neutral-200">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-2 font-extrabold text-lg text-neutral-900 hover:text-indigo-600 transition-colors"
        >
          <div className="w-8 h-8 rounded-lg bg-indigo-600/10 border border-indigo-500/20 flex items-center justify-center text-indigo-600">
            <Laptop className="w-4 h-4" />
          </div>
          <span className="tracking-tight">Utsav Jetani</span>
        </Link>
        <button
          className="md:hidden text-neutral-500 hover:text-neutral-800"
          onClick={() => setMobileOpen(false)}
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Nav Links */}
      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all duration-150",
                isActive
                  ? "bg-indigo-650 text-white shadow-lg shadow-indigo-600/10"
                  : "text-neutral-500 hover:text-neutral-800 hover:bg-neutral-100"
              )}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Footer / Logout */}
      <div className="pt-4 mt-auto border-t border-neutral-200 space-y-1">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between px-4 py-2.5 text-xs text-neutral-400 hover:text-neutral-600 rounded-lg transition-colors"
        >
          <span className="flex items-center gap-1.5">View Live Site</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-sm font-medium text-red-650 hover:text-red-700 hover:bg-red-50 rounded-xl transition-all duration-150 cursor-pointer"
        >
          <LogOut className="w-4 h-4 shrink-0" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Navigation */}
      <div className="hidden md:flex h-screen sticky top-0 shrink-0 select-none">
        {navContent}
      </div>

      {/* Mobile Toggle Bar */}
      <div className="md:hidden w-full bg-white border-b border-neutral-200 p-4 flex items-center justify-between select-none">
        <Link href="/" target="_blank" className="flex items-center gap-2 font-bold text-neutral-900">
          <div className="w-7 h-7 rounded-md bg-indigo-650/10 flex items-center justify-center text-indigo-600 text-xs font-bold">
            UJ
          </div>
          <span>Utsav Jetani</span>
        </Link>
        <button
          onClick={() => setMobileOpen(true)}
          className="p-1 text-neutral-500 hover:text-neutral-800 transition-colors"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={cn(
          "fixed inset-0 z-50 md:hidden bg-black/40 backdrop-blur-sm transition-opacity duration-300",
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setMobileOpen(false)}
      >
        <div
          className={cn(
            "fixed top-0 bottom-0 left-0 w-64 bg-white transition-transform duration-300 ease-out",
            mobileOpen ? "translate-x-0" : "-translate-x-full"
          )}
          onClick={(e) => e.stopPropagation()}
        >
          {navContent}
        </div>
      </div>
    </>
  );
}
