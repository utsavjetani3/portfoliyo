import React from "react";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { Sidebar } from "@/components/admin/Sidebar";
import { Header } from "@/components/admin/Header";
import { isDbConnected } from "@/lib/db";
import { AdminSessionTracker } from "@/components/admin/AdminSessionTracker";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();

  // Protect admin sub-routes server-side
  if (!session?.user) {
    redirect("/login");
  }

  const isDemo = !isDbConnected();

  return (
    <div className="min-h-screen bg-[#f8f9fa] text-neutral-800 flex flex-col md:flex-row relative">
      <AdminSessionTracker />
      {/* Mesh Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000003_1px,transparent_1px),linear-gradient(to_bottom,#00000003_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute top-10 left-10 w-96 h-96 bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Admin Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 z-10 md:h-screen md:overflow-y-auto">
        <Header userEmail={session.user.email || "utsavjetani3@gmail.com"} isDemoMode={isDemo} />
        <main className="flex-1 p-4 sm:p-6 md:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
