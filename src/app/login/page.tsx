import React from "react";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/LoginForm";
import { Laptop } from "lucide-react";

export const metadata = {
  title: "Admin Login | Utsav Jetani Portfolio",
  description: "Secure login for Utsav Jetani portfolio administration panel.",
};

export default async function LoginPage() {
  const session = await auth();

  // If already logged in, redirect to admin panel dashboard
  if (session?.user) {
    redirect("/admin");
  }

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center p-4 relative overflow-hidden bg-[#030303]">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Grid Pattern Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

      <div className="w-full max-w-md z-10 flex flex-col gap-6">
        <div className="flex flex-col items-center text-center gap-2">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shadow-inner mb-2">
            <Laptop className="w-6 h-6 animate-pulse" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">
            Access Dashboard
          </h1>
          <p className="text-sm text-neutral-400">
            Welcome back. Please sign in to manage your platform.
          </p>
        </div>

        <div className="glass p-8 rounded-2xl border border-white/5 shadow-2xl bg-[#0a0a0a]/60">
          <LoginForm />
        </div>

        <p className="text-center text-xs text-neutral-500">
          Authorized personnel only. Sessions are encrypted and logged.
        </p>
      </div>
    </main>
  );
}
