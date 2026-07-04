"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { projectSchema } from "@/lib/validations";
import { upsertProjectAction, deleteProjectAction, toggleProjectFeaturedAction } from "@/lib/actions/projects";
import { useAppState } from "@/lib/store";
import {
  Plus,
  Edit2,
  Trash2,
  Star,
  ExternalLink,
  Github,
  Loader2,
  X,
  Tag
} from "lucide-react";
import { cn } from "@/lib/utils";
import { z } from "zod";

type ProjectFormValues = z.infer<typeof projectSchema>;

interface SerializedProject {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  challenge: string;
  solution: string;
  results: string;
  thumbnail: string;
  screenshots: string[];
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  featured: boolean;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  createdAt: string;
}

export function ProjectsClient({ initialProjects }: { initialProjects: SerializedProject[] }) {
  const [projects, setProjects] = useState<SerializedProject[]>(initialProjects);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<SerializedProject | null>(null);
  const [loading, setLoading] = useState(false);
  const { addToast } = useAppState();

  const categories = [
    "School ERP Platform",
    "Healthcare Platform",
    "Fashion Website",
    "Ride Management Platform",
    "Food Ordering Platform",
    "Business Service Platform",
    "ERP",
    "SaaS",
    "Healthcare",
    "E-Commerce",
    "Business",
    "Dashboard",
    "Other"
  ] as const;

  // Form setup
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectSchema),
    defaultValues: {
      title: "",
      category: "SaaS",
      description: "",
      challenge: "",
      solution: "",
      results: "",
      thumbnail: "",
      screenshots: [],
      techStack: [],
      liveUrl: "",
      githubUrl: "",
      featured: false,
      seoTitle: "",
      seoDescription: "",
      seoKeywords: [],
    },
  });

  const watchTechStack = watch("techStack") || [];
  const watchScreenshots = watch("screenshots") || [];

  const openAddModal = () => {
    setEditingProject(null);
    reset({
      title: "",
      category: "SaaS",
      description: "",
      challenge: "",
      solution: "",
      results: "",
      thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop",
      screenshots: [],
      techStack: ["React.js", "Node.js"],
      liveUrl: "",
      githubUrl: "",
      featured: false,
      seoTitle: "",
      seoDescription: "",
      seoKeywords: ["SaaS", "Full Stack"],
    });
    setIsModalOpen(true);
  };

  const openEditModal = (project: SerializedProject) => {
    setEditingProject(project);
    reset({
      title: project.title,
      category: project.category as any,
      description: project.description,
      challenge: project.challenge,
      solution: project.solution,
      results: project.results,
      thumbnail: project.thumbnail,
      screenshots: project.screenshots,
      techStack: project.techStack,
      liveUrl: project.liveUrl,
      githubUrl: project.githubUrl,
      featured: project.featured,
      seoTitle: project.seoTitle,
      seoDescription: project.seoDescription,
      seoKeywords: project.seoKeywords,
    });
    setIsModalOpen(true);
  };

  const onSubmit = async (data: ProjectFormValues) => {
    setLoading(true);
    try {
      const res = await upsertProjectAction(editingProject?.id || null, data);
      if (res.error) {
        addToast(res.error, "error");
      } else {
        addToast("Project saved successfully.", "success");
        setIsModalOpen(false);
        window.location.reload();
      }
    } catch (err) {
      addToast("Failed to save project.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (projectId: string) => {
    if (!window.confirm("Are you sure you want to delete this project? This cannot be undone.")) return;
    try {
      const res = await deleteProjectAction(projectId);
      if (res.error) {
        addToast(res.error, "error");
      } else {
        addToast("Project deleted successfully.", "success");
        setProjects(projects.filter((p) => p.id !== projectId));
      }
    } catch (err) {
      addToast("Failed to delete project.", "error");
    }
  };

  const handleToggleFeatured = async (projectId: string, currentStatus: boolean) => {
    try {
      const nextStatus = !currentStatus;
      const res = await toggleProjectFeaturedAction(projectId, nextStatus);
      if (res.error) {
        addToast(res.error, "error");
      } else {
        addToast(nextStatus ? "Project marked as featured." : "Project removed from featured list.", "success");
        setProjects(
          projects.map((p) => (p.id === projectId ? { ...p, featured: nextStatus } : p))
        );
      }
    } catch (err) {
      addToast("Failed to toggle featured status.", "error");
    }
  };

  // Helper arrays parsing
  const [techInput, setTechInput] = useState("");
  const addTechTag = () => {
    if (!techInput.trim()) return;
    if (watchTechStack.includes(techInput.trim())) return;
    setValue("techStack", [...watchTechStack, techInput.trim()]);
    setTechInput("");
  };

  const removeTechTag = (tag: string) => {
    setValue("techStack", watchTechStack.filter((t) => t !== tag));
  };

  const [screenshotInput, setScreenshotInput] = useState("");
  const addScreenshotUrl = () => {
    if (!screenshotInput.trim()) return;
    setValue("screenshots", [...watchScreenshots, screenshotInput.trim()]);
    setScreenshotInput("");
  };

  const removeScreenshotUrl = (idx: number) => {
    setValue("screenshots", watchScreenshots.filter((_, i) => i !== idx));
  };

  return (
    <div className="space-y-6">
      {/* Header Panel */}
      <div className="flex justify-between items-center bg-white p-4 rounded-2xl border border-neutral-200 shadow-sm select-none">
        <div>
          <h3 className="text-sm font-bold text-neutral-800">Project Case Studies ({projects.length})</h3>
          <p className="text-[11px] text-neutral-500">Manage digital creations and highlight featured works.</p>
        </div>
        <button
          onClick={openAddModal}
          className="flex items-center gap-2 py-2 px-4 bg-indigo-650 hover:bg-indigo-600 active:bg-indigo-755 text-white text-xs font-semibold rounded-xl transition-all shadow-sm cursor-pointer"
        >
          <Plus className="w-4.5 h-4.5" />
          <span>Add Project</span>
        </button>
      </div>

      {/* Grid of Projects */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.length === 0 ? (
          <div className="col-span-full py-16 text-center border border-dashed border-neutral-200 rounded-2xl bg-neutral-50 flex flex-col items-center justify-center">
            <Tag className="w-10 h-10 text-neutral-400 mb-2" />
            <p className="text-sm text-neutral-550">No project case studies found. Create your first!</p>
          </div>
        ) : (
          projects.map((project) => (
            <div
              key={project.id}
              className="glass bg-white rounded-2xl border border-neutral-200 overflow-hidden flex flex-col shadow-sm hover:border-neutral-300 transition-all duration-300 group"
            >
              {/* Thumbnail Container */}
              <div className="relative aspect-video w-full bg-neutral-100 overflow-hidden animate-none">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                {/* Category Badge */}
                <span className="absolute top-3 left-3 px-2 py-1 rounded bg-black/60 backdrop-blur-md text-[10px] font-bold text-white border border-neutral-700/30 uppercase">
                  {project.category}
                </span>

              </div>

              {/* Title & Info */}
              <div className="p-5 flex-1 flex flex-col gap-3">
                <div className="space-y-1">
                  <h4 className="text-base font-bold text-neutral-850 group-hover:text-indigo-650 transition-colors">
                    {project.title}
                  </h4>
                  <p className="text-xs text-neutral-500 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1 mt-auto pt-2">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded bg-neutral-50 border border-neutral-200 text-[9px] font-medium text-neutral-600 font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span className="px-2 py-0.5 rounded bg-neutral-50 border border-neutral-200 text-[9px] font-medium text-neutral-500">
                      +{project.techStack.length - 4} more
                    </span>
                  )}
                </div>
              </div>

              <div className="px-5 py-3 border-t border-neutral-200 bg-neutral-50 flex justify-between items-center text-xs">
                <div className="flex gap-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 text-neutral-500 hover:text-neutral-800 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => openEditModal(project)}
                    className="p-1.5 text-neutral-500 hover:text-indigo-650 rounded hover:bg-indigo-50 transition-colors cursor-pointer"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(project.id)}
                    className="p-1.5 text-neutral-500 hover:text-red-600 rounded hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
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
          
          <div className="glass bg-white w-full max-w-3xl rounded-2xl border border-neutral-200 overflow-hidden shadow-2xl z-10 flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="flex justify-between items-center px-6 py-4 bg-neutral-50 border-b border-neutral-200 shrink-0">
              <h3 className="text-sm font-bold text-neutral-900">
                {editingProject ? `Edit Case Study: ${editingProject.title}` : "Create Case Study"}
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-neutral-500 hover:text-neutral-855 transition-colors p-1 rounded-lg hover:bg-neutral-100"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body (Scrollable Form) */}
            <form onSubmit={handleSubmit(onSubmit)} className="overflow-y-auto p-6 flex-1 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Title */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-700">Project Title</label>
                  <input
                    type="text"
                    placeholder="Enter project title"
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-xl py-2 px-3 text-xs text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-indigo-500/50"
                    {...register("title")}
                  />
                  {errors.title && <p className="text-[10px] text-red-500">{errors.title.message}</p>}
                </div>

                {/* Category */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-700">Category</label>
                  <select
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-xl py-2.5 px-3 text-xs text-neutral-800 focus:outline-none focus:border-indigo-500/50"
                    {...register("category")}
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                  {errors.category && <p className="text-[10px] text-red-500">{errors.category.message}</p>}
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-neutral-700">Short Description</label>
                <textarea
                  rows={2}
                  placeholder="Summarize the project's purpose and context..."
                  className="w-full bg-neutral-50 border border-neutral-200 rounded-xl py-2.5 px-3 text-xs text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-indigo-500/50 resize-y"
                  {...register("description")}
                />
                {errors.description && <p className="text-[10px] text-red-500">{errors.description.message}</p>}
              </div>

              {/* Case Study Details Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Challenge */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-700">The Challenge</label>
                  <textarea
                    rows={4}
                    placeholder="What real-world problem was faced?"
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-xl py-2 px-3 text-xs text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-indigo-500/50 resize-none"
                    {...register("challenge")}
                  />
                  {errors.challenge && <p className="text-[10px] text-red-500">{errors.challenge.message}</p>}
                </div>

                {/* Solution */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-700">The Solution</label>
                  <textarea
                    rows={4}
                    placeholder="How did you solve it?"
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-xl py-2 px-3 text-xs text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-indigo-500/50 resize-none"
                    {...register("solution")}
                  />
                  {errors.solution && <p className="text-[10px] text-red-500">{errors.solution.message}</p>}
                </div>

                {/* Results */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-700">The Results</label>
                  <textarea
                    rows={4}
                    placeholder="What metrics or outcomes were achieved?"
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-xl py-2 px-3 text-xs text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-indigo-500/50 resize-none"
                    {...register("results")}
                  />
                  {errors.results && <p className="text-[10px] text-red-500">{errors.results.message}</p>}
                </div>
              </div>

              {/* URLs Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-700">Live deployment URL</label>
                  <input
                    type="text"
                    placeholder="https://example.com"
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-xl py-2 px-3 text-xs text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-indigo-500/50"
                    {...register("liveUrl")}
                  />
                  {errors.liveUrl && <p className="text-[10px] text-red-500">{errors.liveUrl.message}</p>}
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-700">GitHub Repository URL</label>
                  <input
                    type="text"
                    placeholder="https://github.com/..."
                    className="w-full bg-neutral-50 border border-neutral-200 rounded-xl py-2 px-3 text-xs text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-indigo-500/50"
                    {...register("githubUrl")}
                  />
                  {errors.githubUrl && <p className="text-[10px] text-red-500">{errors.githubUrl.message}</p>}
                </div>
              </div>

              {/* Image upload URLs */}
              <div className="space-y-4 bg-neutral-55 p-4 rounded-xl border border-neutral-200">
                <h4 className="text-xs font-bold text-neutral-800 uppercase tracking-wider">Project Media Links</h4>
                
                {/* Thumbnail */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-700">Main Thumbnail URL (Cloudinary or Unsplash)</label>
                  <input
                    type="text"
                    placeholder="https://..."
                    className="w-full bg-white border border-neutral-200 rounded-xl py-2 px-3 text-xs text-neutral-800 placeholder:text-neutral-400 focus:outline-none focus:border-indigo-500/50"
                    {...register("thumbnail")}
                  />
                  {errors.thumbnail && <p className="text-[10px] text-red-500">{errors.thumbnail.message}</p>}
                </div>

                {/* Screenshots List manager */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-neutral-700">Screenshots Gallery</label>
                  
                  {/* Current screenshots */}
                  <div className="flex flex-wrap gap-2">
                    {watchScreenshots.map((url, idx) => (
                      <div key={idx} className="relative w-20 h-12 bg-white rounded-lg border border-neutral-200 overflow-hidden">
                        <img src={url} className="w-full h-full object-cover" />
                        <button
                          type="button"
                          onClick={() => removeScreenshotUrl(idx)}
                          className="absolute top-0.5 right-0.5 bg-black/60 text-red-400 hover:text-red-350 p-0.5 rounded-full"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))}
                  </div>

                  {/* Add screenshot */}
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Add screenshot URL..."
                      value={screenshotInput}
                      onChange={(e) => setScreenshotInput(e.target.value)}
                      className="flex-1 bg-white border border-neutral-200 rounded-xl py-1.5 px-3 text-xs text-neutral-800 focus:outline-none focus:border-indigo-500/50"
                    />
                    <button
                      type="button"
                      onClick={addScreenshotUrl}
                      className="py-1.5 px-3 bg-neutral-100 hover:bg-neutral-200 text-xs text-neutral-700 border border-neutral-200 rounded-xl transition-all"
                    >
                      Add Url
                    </button>
                  </div>
                </div>
              </div>

              {/* Tech stack Tag manager */}
              <div className="space-y-3 bg-neutral-55 p-4 rounded-xl border border-neutral-200">
                <h4 className="text-xs font-bold text-neutral-800 uppercase tracking-wider">Tech Stack Tags</h4>
                <div className="flex flex-wrap gap-1.5">
                  {watchTechStack.map((tag) => (
                    <span
                      key={tag}
                      className="flex items-center gap-1 px-2.5 py-1 rounded bg-white border border-neutral-200 text-xs text-neutral-700"
                    >
                      <span>{tag}</span>
                      <button
                        type="button"
                        onClick={() => removeTechTag(tag)}
                        className="text-neutral-400 hover:text-red-600 p-0.5"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </span>
                  ))}
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="e.g. Next.js, React, Tailwind"
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addTechTag();
                      }
                    }}
                    className="flex-1 bg-white border border-neutral-200 rounded-xl py-1.5 px-3 text-xs text-neutral-850 focus:outline-none focus:border-indigo-500/50"
                  />
                  <button
                    type="button"
                    onClick={addTechTag}
                    className="py-1.5 px-3 bg-neutral-100 hover:bg-neutral-200 text-xs text-neutral-700 border border-neutral-200 rounded-xl transition-all"
                  >
                    Add Tag
                  </button>
                </div>
                {errors.techStack && <p className="text-[10px] text-red-500">{errors.techStack.message}</p>}
              </div>

              {/* SEO Configuration Block */}
              <div className="space-y-4 bg-neutral-55 p-4 rounded-xl border border-neutral-200">
                <h4 className="text-xs font-bold text-neutral-800 uppercase tracking-wider">SEO Settings</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-neutral-700">Meta Title</label>
                    <input
                      type="text"
                      placeholder="Enter SEO meta title"
                      className="w-full bg-white border border-neutral-200 rounded-xl py-2 px-3 text-xs text-neutral-850 focus:outline-none"
                      {...register("seoTitle")}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-neutral-700">Meta Description</label>
                    <input
                      type="text"
                      placeholder="Enter SEO meta description"
                      className="w-full bg-white border border-neutral-200 rounded-xl py-2 px-3 text-xs text-neutral-850 focus:outline-none"
                      {...register("seoDescription")}
                    />
                  </div>
                </div>
              </div>

              {/* Featured toggle */}
              <div className="flex items-center gap-3 bg-neutral-55 p-4 rounded-xl border border-neutral-200">
                <input
                  id="featured"
                  type="checkbox"
                  className="w-4.5 h-4.5 rounded border-neutral-300 text-indigo-650 focus:ring-0 focus:ring-offset-0 bg-white cursor-pointer"
                  {...register("featured")}
                />
                <label htmlFor="featured" className="text-xs font-bold text-neutral-800 cursor-pointer select-none">
                  Highlight this project as a primary featured Case Study
                </label>
              </div>

              {/* Actions Footer */}
              <div className="flex gap-4 border-t border-neutral-200 pt-6 justify-end">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="py-2.5 px-4 border border-neutral-200 hover:bg-neutral-100 rounded-xl text-xs font-semibold text-neutral-500 hover:text-neutral-800 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="py-2.5 px-5 bg-indigo-650 hover:bg-indigo-600 active:bg-indigo-755 text-white text-xs font-semibold rounded-xl transition-all shadow-sm flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Saving Case Study...</span>
                    </>
                  ) : (
                    <span>Save Project</span>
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
