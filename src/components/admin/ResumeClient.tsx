"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { resumeSchema } from "@/lib/validations";
import { upsertResumeAction } from "@/lib/actions/resume";
import { useAppState } from "@/lib/store";
import {
  FileText,
  Download,
  Calendar,
  ExternalLink,
  Loader2,
  RefreshCw,
  Info,
  Upload
} from "lucide-react";
import { z } from "zod";

type ResumeFormValues = z.infer<typeof resumeSchema>;

interface SerializedResume {
  id: string;
  fileUrl: string;
  version: string;
  downloadCount: number;
  active: boolean;
  createdAt: string;
}

export function ResumeClient({ initialResume }: { initialResume: SerializedResume | null }) {
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const { addToast } = useAppState();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<ResumeFormValues>({
    resolver: zodResolver(resumeSchema),
    defaultValues: {
      fileUrl: initialResume?.fileUrl || "/Utsav_Jetani_Resume.pdf",
      version: initialResume?.version || "June 2026",
      active: true,
    },
  });

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf" && !file.name.endsWith(".pdf")) {
      addToast("Please upload a PDF file only.", "error");
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const res = await fetch("/api/resume/upload", {
        method: "POST",
        body: formData,
      });

      const result = await res.json();
      if (res.ok && result.success) {
        setValue("fileUrl", result.url);
        addToast("PDF uploaded successfully! Click 'Update Live Resume' to save changes.", "success");
      } else {
        addToast(result.error || "Upload failed.", "error");
      }
    } catch (err) {
      addToast("Network error uploading file.", "error");
    } finally {
      setUploading(false);
    }
  };

  const onSubmit = async (data: ResumeFormValues) => {
    setLoading(true);
    try {
      const res = await upsertResumeAction(data);
      if (res.error) {
        addToast(res.error, "error");
      } else {
        addToast("Resume updated successfully.", "success");
        window.location.reload();
      }
    } catch (err) {
      addToast("Failed to save resume.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Analytics Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass bg-white p-6 rounded-2xl border border-neutral-200 flex items-center gap-4 shadow-sm select-none col-span-1">
          <div className="w-12 h-12 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600 shrink-0">
            <Download className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-500">
              Total Downloads
            </span>
            <h3 className="text-3xl font-extrabold tracking-tight text-neutral-850 mt-0.5">
              {initialResume?.downloadCount || 0}
            </h3>
          </div>
        </div>

        <div className="glass bg-white p-6 rounded-2xl border border-neutral-200 flex items-center gap-4 shadow-sm select-none col-span-1">
          <div className="w-12 h-12 rounded-xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600 shrink-0">
            <Calendar className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-500">
              Active Version
            </span>
            <h3 className="text-lg font-bold tracking-tight text-neutral-850 mt-0.5">
              {initialResume?.version || "Not Set"}
            </h3>
          </div>
        </div>
        
        <div className="glass bg-white p-6 rounded-2xl border border-neutral-200 flex items-center gap-4 shadow-sm select-none col-span-1">
          <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shrink-0">
            <FileText className="w-6 h-6" />
          </div>
          <div className="min-w-0 flex-1">
            <span className="text-[10px] uppercase font-bold tracking-wider text-neutral-500">
              Live PDF File
            </span>
            <div className="flex items-center gap-1.5 mt-0.5 min-w-0">
              <a
                href={initialResume?.fileUrl || "#"}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-semibold text-indigo-650 hover:text-indigo-700 hover:underline truncate inline-block max-w-[150px]"
              >
                View PDF File
              </a>
              <ExternalLink className="w-3.5 h-3.5 text-neutral-500 shrink-0" />
            </div>
          </div>
        </div>
      </div>

      {/* Editor Block */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form panel */}
        <div className="lg:col-span-2 glass bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm space-y-6">
          <div>
            <h3 className="text-base font-bold text-neutral-800">Upload & Replace Resume</h3>
            <p className="text-xs text-neutral-500">
              Input your PDF file location (e.g. Cloudinary storage link) and set a version label.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Version */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-neutral-700">Version Label</label>
              <input
                type="text"
                placeholder="Enter version label"
                className="w-full bg-neutral-50 border border-neutral-200 rounded-xl py-2 px-3 text-xs text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-indigo-500/50"
                {...register("version")}
              />
              {errors.version && <p className="text-[10px] text-red-500">{errors.version.message}</p>}
            </div>

            {/* File Upload */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-neutral-700 flex items-center gap-1.5">
                <Upload className="w-3.5 h-3.5 text-indigo-600" />
                <span>Upload Local PDF Resume</span>
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="file"
                  accept=".pdf"
                  disabled={uploading || loading}
                  onChange={handleFileUpload}
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl py-2 px-3 text-xs text-neutral-800 file:mr-2.5 file:py-1 file:px-2 file:rounded file:border-0 file:text-[10px] file:font-semibold file:bg-indigo-50 file:text-indigo-650 hover:file:bg-indigo-100 file:cursor-pointer disabled:opacity-60"
                />
                {uploading && <Loader2 className="w-4 h-4 animate-spin text-indigo-600 shrink-0" />}
              </div>
              <p className="text-[10px] text-neutral-500">
                Directly uploads and overwrites the public PDF resume on your portfolio.
              </p>
            </div>

            {/* File URL */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-neutral-700">Resume PDF URL</label>
              <input
                type="text"
                placeholder="https://res.cloudinary.com/..."
                className="w-full bg-neutral-50 border border-neutral-200 rounded-xl py-2 px-3 text-xs text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-indigo-500/50"
                {...register("fileUrl")}
              />
              {errors.fileUrl && <p className="text-[10px] text-red-500">{errors.fileUrl.message}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="py-2.5 px-4 bg-indigo-650 hover:bg-indigo-600 active:bg-indigo-755 text-white text-xs font-semibold rounded-xl transition-all shadow-sm flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Replacing Resume...</span>
                </>
              ) : (
                <>
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Update Live Resume</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Informative tips panel */}
        <div className="glass bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm space-y-4 select-none">
          <div className="flex gap-2.5 items-start text-neutral-700">
            <Info className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-neutral-850">How download tracking works</h4>
              <p className="text-xs text-neutral-500 leading-relaxed">
                The public resume download triggers an API route at <code className="text-indigo-600 bg-neutral-50 px-1 py-0.5 rounded border border-neutral-200 font-mono">/api/resume/download</code>. This increments database download counts and daily analytics events before instantly redirecting the client to the hosted PDF.
              </p>
            </div>
          </div>
          <div className="flex gap-2.5 items-start text-neutral-700">
            <Info className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-neutral-850">Cloudinary Hosting</h4>
              <p className="text-xs text-neutral-500 leading-relaxed">
                You can host your PDF on Cloudinary, Dropbox, Google Drive, or Github Pages. Simply paste the direct PDF link in the URL box and click update to make it active instantly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
