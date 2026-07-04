"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema } from "@/lib/validations";
import { loginAction } from "@/lib/actions/auth";
import { useAppState } from "@/lib/store";
import { useRouter } from "next/navigation";
import { z } from "zod";
import { KeyRound, Mail, Loader2, ArrowRight } from "lucide-react";

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginForm() {
  const [loading, setLoading] = useState(false);
  const { addToast } = useAppState();
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginFormValues) => {
    setLoading(true);
    
    const formData = new FormData();
    formData.append("email", data.email);
    formData.append("password", data.password);

    try {
      const response = await loginAction(null, formData);
      
      if (response?.error) {
        addToast(response.error, "error");
      } else if (response?.success) {
        addToast("Signed in successfully. Redirecting...", "success");
        // Track that the user has just logged in, so tab-close/active-tab checking doesn't log them out immediately
        if (typeof window !== "undefined") {
          sessionStorage.setItem("just_logged_in", "true");
        }
        // Force refresh and redirect
        router.refresh();
        router.push("/admin");
      }
    } catch (error) {
      console.error("Login client error:", error);
      addToast("A network error occurred. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      {/* Username Input */}
      <div className="space-y-1.5">
        <label htmlFor="email" className="text-xs font-semibold text-neutral-300">
          Username
        </label>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500">
            <Mail className="w-4 h-4" />
          </span>
          <input
            id="email"
            type="text"
            placeholder="Enter your username"
            disabled={loading}
            className="w-full bg-[#121212]/50 border border-white/5 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/20 transition-all"
            {...register("email")}
          />
        </div>
        {errors.email && (
          <p className="text-xs text-red-500 font-medium">{errors.email.message}</p>
        )}
      </div>

      {/* Password Input */}
      <div className="space-y-1.5">
        <div className="flex justify-between items-center">
          <label htmlFor="password" className="text-xs font-semibold text-neutral-300">
            Password
          </label>
        </div>
        <div className="relative">
          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-500">
            <KeyRound className="w-4 h-4" />
          </span>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            disabled={loading}
            className="w-full bg-[#121212]/50 border border-white/5 rounded-xl py-3 pl-11 pr-4 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/20 transition-all"
            {...register("password")}
          />
        </div>
        {errors.password && (
          <p className="text-xs text-red-500 font-medium">{errors.password.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 px-4 bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 disabled:opacity-50 text-white text-sm font-semibold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer shadow-lg hover:shadow-indigo-500/20"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Authenticating...</span>
          </>
        ) : (
          <>
            <span>Sign In</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>


    </form>
  );
}
