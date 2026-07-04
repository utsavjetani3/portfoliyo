"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { testimonialSchema } from "@/lib/validations";
import { upsertTestimonialAction, deleteTestimonialAction, toggleTestimonialFeaturedAction } from "@/lib/actions/testimonials";
import { useAppState } from "@/lib/store";
import {
  Plus,
  Edit2,
  Trash2,
  Star,
  Loader2,
  X,
  UserCheck,
  Quote
} from "lucide-react";
import { cn } from "@/lib/utils";
import { z } from "zod";

type TestimonialFormValues = z.infer<typeof testimonialSchema>;

interface SerializedTestimonial {
  id: string;
  name: string;
  company: string;
  role: string;
  content: string;
  avatar: string;
  featured: boolean;
  createdAt: string;
}

export function TestimonialsClient({ initialTestimonials }: { initialTestimonials: SerializedTestimonial[] }) {
  const [testimonials, setTestimonials] = useState<SerializedTestimonial[]>(initialTestimonials);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTestimonial, setEditingTestimonial] = useState<SerializedTestimonial | null>(null);
  const [loading, setLoading] = useState(false);
  const { addToast } = useAppState();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<TestimonialFormValues>({
    resolver: zodResolver(testimonialSchema),
    defaultValues: {
      name: "",
      company: "",
      role: "",
      content: "",
      avatar: "",
      featured: false,
    },
  });

  const openAddModal = () => {
    setEditingTestimonial(null);
    reset({
      name: "",
      company: "",
      role: "",
      content: "",
      avatar: `https://images.unsplash.com/photo-${[
        "1534528741775-53994a69daeb",
        "1507003211169-0a1dd7228f2d",
        "1494790108377-be9c29b29330",
        "1500648767791-00dcc994a43e",
      ][Math.floor(Math.random() * 4)]}?q=80&w=150&auto=format&fit=crop`,
      featured: false,
    });
    setIsModalOpen(true);
  };

  const openEditModal = (testimonial: SerializedTestimonial) => {
    setEditingTestimonial(testimonial);
    reset({
      name: testimonial.name,
      company: testimonial.company,
      role: testimonial.role,
      content: testimonial.content,
      avatar: testimonial.avatar,
      featured: testimonial.featured,
    });
    setIsModalOpen(true);
  };

  const onSubmit = async (data: TestimonialFormValues) => {
    setLoading(true);
    try {
      const res = await upsertTestimonialAction(editingTestimonial?.id || null, data);
      if (res.error) {
        addToast(res.error, "error");
      } else {
        addToast("Testimonial saved successfully.", "success");
        setIsModalOpen(false);
        window.location.reload();
      }
    } catch (err) {
      addToast("Failed to save testimonial.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (testimonialId: string) => {
    if (!window.confirm("Are you sure you want to delete this testimonial?")) return;
    try {
      const res = await deleteTestimonialAction(testimonialId);
      if (res.error) {
        addToast(res.error, "error");
      } else {
        addToast("Testimonial deleted successfully.", "success");
        setTestimonials(testimonials.filter((t) => t.id !== testimonialId));
      }
    } catch (err) {
      addToast("Failed to delete testimonial.", "error");
    }
  };

  const handleToggleFeatured = async (testimonialId: string, currentStatus: boolean) => {
    try {
      const nextStatus = !currentStatus;
      const res = await toggleTestimonialFeaturedAction(testimonialId, nextStatus);
      if (res.error) {
        addToast(res.error, "error");
      } else {
        addToast(nextStatus ? "Testimonial highlighted on homepage." : "Testimonial hidden from homepage highlights.", "success");
        setTestimonials(
          testimonials.map((t) => (t.id === testimonialId ? { ...t, featured: nextStatus } : t))
        );
      }
    } catch (err) {
      addToast("Failed to toggle featured status.", "error");
    }
  };

  return (
    <div className="space-y-6">
      {/* Actions Header Bar */}
      <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-neutral-200 shadow-sm select-none">
        <div>
          <h3 className="text-sm font-bold text-neutral-800">Client Testimonials ({testimonials.length})</h3>
          <p className="text-[11px] text-neutral-500">Manage client references, feedback, and display rules.</p>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 py-2 px-4 bg-indigo-650 hover:bg-indigo-600 active:bg-indigo-755 text-white text-xs font-semibold rounded-xl transition-all shadow-sm cursor-pointer"
        >
          <Plus className="w-4.5 h-4.5" />
          <span>Add Testimonial</span>
        </button>
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {testimonials.length === 0 ? (
          <div className="col-span-full py-16 text-center border border-dashed border-neutral-200 rounded-2xl bg-neutral-50 flex flex-col items-center justify-center">
            <UserCheck className="w-10 h-10 text-neutral-400 mb-2" />
            <p className="text-sm text-neutral-550">No testimonials written yet. Collect client praise!</p>
          </div>
        ) : (
          testimonials.map((t) => (
            <div
              key={t.id}
              className="glass bg-white p-6 rounded-2xl border border-neutral-200 flex flex-col justify-between shadow-sm relative group transition-all duration-300 hover:border-neutral-300"
            >
              {/* Featured Ribbon Star */}
              <button
                onClick={() => handleToggleFeatured(t.id, t.featured)}
                className={cn(
                  "absolute top-4 right-4 p-1.5 rounded-full border transition-all cursor-pointer",
                  t.featured
                    ? "bg-amber-500 border-amber-400 text-white shadow-md shadow-amber-500/25"
                    : "bg-neutral-50 border-neutral-200 text-neutral-400 hover:text-neutral-700"
                )}
              >
                <Star className="w-3.5 h-3.5 fill-current" />
              </button>

              <Quote className="w-8 h-8 text-neutral-200 mb-4 shrink-0" />

              <p className="text-xs text-neutral-600 italic leading-relaxed mb-6">
                "{t.content}"
              </p>

              {/* Profile card info */}
              <div className="flex items-center gap-3 border-t border-neutral-200 pt-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-10 h-10 rounded-full object-cover border border-neutral-200 bg-neutral-100 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <h4 className="text-xs font-bold text-neutral-800 truncate">{t.name}</h4>
                  <p className="text-[10px] text-neutral-500 truncate">
                    {t.role} at <span className="text-neutral-700 font-semibold">{t.company}</span>
                  </p>
                </div>
                
                {/* CMS Edit buttons */}
                <div className="flex gap-1 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => openEditModal(t)}
                    className="p-1 text-neutral-500 hover:text-indigo-650 hover:bg-indigo-50 rounded transition-colors cursor-pointer"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleDelete(t.id)}
                    className="p-1 text-neutral-500 hover:text-red-650 hover:bg-red-50 rounded transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Editor Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsModalOpen(false)} />
          
          <div className="glass bg-white w-full max-w-lg rounded-2xl border border-neutral-200 overflow-hidden shadow-2xl z-10 flex flex-col">
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 bg-neutral-50 border-b border-neutral-200 shrink-0">
              <h3 className="text-sm font-bold text-neutral-900">
                {editingTestimonial ? "Edit Testimonial" : "Create Testimonial"}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-neutral-500 hover:text-neutral-800 transition-colors p-1 rounded-lg hover:bg-neutral-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Client Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-700">Client Name</label>
                  <input
                    type="text"
                    placeholder="Enter client name"
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-xl py-2 px-3 text-xs text-neutral-800 focus:outline-none focus:border-indigo-500/50"
                    {...register("name")}
                  />
                  {errors.name && <p className="text-[10px] text-red-500">{errors.name.message}</p>}
                </div>

                {/* Company */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-700">Company</label>
                  <input
                    type="text"
                    placeholder="Enter company name"
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-xl py-2 px-3 text-xs text-neutral-800 focus:outline-none focus:border-indigo-500/50"
                    {...register("company")}
                  />
                  {errors.company && <p className="text-[10px] text-red-500">{errors.company.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Client Role */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-700">Client Role</label>
                  <input
                    type="text"
                    placeholder="Enter client role"
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-xl py-2 px-3 text-xs text-neutral-800 focus:outline-none focus:border-indigo-500/50"
                    {...register("role")}
                  />
                  {errors.role && <p className="text-[10px] text-red-500">{errors.role.message}</p>}
                </div>

                {/* Avatar URL */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-700">Client Avatar URL</label>
                  <input
                    type="text"
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-xl py-2 px-3 text-xs text-neutral-800 focus:outline-none focus:border-indigo-500/50"
                    {...register("avatar")}
                  />
                  {errors.avatar && <p className="text-[10px] text-red-500">{errors.avatar.message}</p>}
                </div>
              </div>

              {/* Feedback Content */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-neutral-700">Testimonial Content</label>
                <textarea
                  rows={4}
                  placeholder="Provide client feedback..."
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl py-2 px-3 text-xs text-neutral-800 focus:outline-none resize-none focus:border-indigo-500/50"
                  {...register("content")}
                />
                {errors.content && <p className="text-[10px] text-red-500">{errors.content.message}</p>}
              </div>

              {/* Featured toggle */}
              <div className="flex items-center gap-3 bg-neutral-55 p-3.5 rounded-xl border border-neutral-200">
                <input
                  id="featured"
                  type="checkbox"
                  className="w-4.5 h-4.5 rounded border-neutral-300 text-indigo-650 focus:ring-0 focus:ring-offset-0 bg-white cursor-pointer"
                  {...register("featured")}
                />
                <label htmlFor="featured" className="text-xs font-bold text-neutral-800 cursor-pointer select-none">
                  Highlight this testimonial on the homepage slider
                </label>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 border-t border-neutral-200 pt-5 justify-end">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="py-2 px-3 border border-neutral-200 hover:bg-neutral-100 rounded-xl text-xs font-semibold text-neutral-500 hover:text-neutral-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="py-2 px-4 bg-indigo-650 hover:bg-indigo-600 active:bg-indigo-755 text-white text-xs font-semibold rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Saving Feedback...</span>
                    </>
                  ) : (
                    <span>Save Testimonial</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
