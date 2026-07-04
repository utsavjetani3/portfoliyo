"use client";

import React, { useState } from "react";
import {
  Search,
  ExternalLink,
  Github,
  Award,
  BookOpen,
  Briefcase,
  X,
  Target,
  Sparkles,
  TrendingUp
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ProjectItem {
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
}

export function ProjectsSection({ projects }: { projects: ProjectItem[] }) {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const categories = [
    "ALL",
    "ERP",
    "Healthcare",
    "E-Commerce",
    "Business",
  ];

  // Map database categories to simplified filters
  const matchesCategory = (projCat: string, filter: string) => {
    if (filter === "ALL") return true;
    const catUpper = projCat.toUpperCase();
    const filterUpper = filter.toUpperCase();
    return catUpper.includes(filterUpper) || filterUpper.includes(catUpper);
  };

  const filteredProjects = projects.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase()) ||
      p.techStack.join(" ").toLowerCase().includes(search.toLowerCase());

    const matchesCat = matchesCategory(p.category, activeCategory);

    return matchesSearch && matchesCat;
  });

  return (
    <section id="projects" className="py-20 px-6 sm:px-8 max-w-6xl mx-auto select-none">
      <div className="space-y-12">
        {/* Header */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Case Studies Showcase
          </h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Real-world projects and ERP systems designed to deliver measurable business outcomes.
          </p>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-stretch sm:items-center bg-[#0a0a0a]/50 p-4 rounded-2xl border border-border/80 shadow-md">
          {/* Categories */}
          <div className="flex flex-wrap gap-1.5 order-2 sm:order-1">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  "py-1.5 px-3 rounded-lg text-xs font-semibold border transition-all cursor-pointer",
                  activeCategory === cat
                    ? "bg-primary border-primary text-white"
                    : "bg-muted/40 border-border text-muted-foreground hover:text-foreground hover:bg-foreground/5"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search bar */}
          <div className="relative w-full sm:w-64 order-1 sm:order-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 w-3.5 h-3.5" />
            <input
              type="text"
              placeholder="Search projects by tech, title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-[#121212]/60 border border-border/60 rounded-xl py-1.5 pl-9 pr-4 text-xs text-foreground placeholder:text-neutral-500 focus:outline-none focus:border-indigo-500/50"
            />
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.length === 0 ? (
            <div className="col-span-full py-16 text-center border border-dashed border-border rounded-2xl bg-muted/5">
              <p className="text-sm text-muted-foreground">No case studies match your search.</p>
            </div>
          ) : (
            filteredProjects.map((p) => (
              <div
                key={p.id}
                onClick={() => setSelectedProject(p)}
                className="glass rounded-2xl border border-border overflow-hidden flex flex-col shadow-lg hover:border-indigo-500/20 transition-all duration-300 hover:-translate-y-1 cursor-pointer group"
              >
                {/* Image */}
                <div className="relative aspect-video w-full bg-neutral-900 overflow-hidden">
                  <img
                    src={p.thumbnail}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
                  
                  {/* Category Badge */}
                  <span className="absolute bottom-3 left-3 px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-[9px] font-bold text-white border border-white/5 uppercase">
                    {p.category}
                  </span>
                </div>

                {/* Details */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div className="space-y-1.5">
                    <h4 className="text-base font-bold text-foreground group-hover:text-primary transition-colors">
                      {p.title}
                    </h4>
                    <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                      {p.description}
                    </p>
                  </div>

                  {/* Tech stack tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {p.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-muted border border-border/60 text-[9px] font-semibold text-muted-foreground font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                    {p.techStack.length > 4 && (
                      <span className="px-2 py-0.5 rounded bg-muted border border-border/60 text-[9px] font-semibold text-neutral-500">
                        +{p.techStack.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Case Study Details Modal Overlay */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          />

          {/* Modal Container */}
          <div className="glass w-full max-w-3xl rounded-3xl border border-border shadow-2xl z-10 flex flex-col max-h-[85vh] overflow-hidden">
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 bg-[#0a0a0a]/50 border-b border-border shrink-0">
              <div className="flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-primary" />
                <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                  Case Study Details
                </span>
              </div>
              <button
                onClick={() => setSelectedProject(null)}
                className="text-neutral-400 hover:text-white transition-colors p-1.5 rounded-lg hover:bg-white/5 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Contents */}
            <div className="overflow-y-auto p-6 space-y-6 flex-1">
              {/* Banner / Title block */}
              <div className="flex flex-col gap-2 border-b border-border pb-5">
                <span className="text-[10px] font-bold text-primary uppercase tracking-widest">
                  {selectedProject.category}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                  {selectedProject.title}
                </h3>
                
                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {selectedProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-muted border border-border/80 text-xs font-medium text-muted-foreground font-mono"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Grid challenge/solution/results */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2.5 bg-red-500/[0.02] border border-red-500/10 p-4 rounded-2xl">
                  <h4 className="text-xs font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Target className="w-4 h-4" />
                    <span>The Challenge</span>
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {selectedProject.challenge}
                  </p>
                </div>

                <div className="space-y-2.5 bg-primary/[0.02] border border-primary/10 p-4 rounded-2xl">
                  <h4 className="text-xs font-bold text-indigo-400 uppercase tracking-wider flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4" />
                    <span>The Solution</span>
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {selectedProject.solution}
                  </p>
                </div>

                <div className="space-y-2.5 bg-green-500/[0.02] border border-green-500/10 p-4 rounded-2xl">
                  <h4 className="text-xs font-bold text-green-400 uppercase tracking-wider flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4" />
                    <span>The Results</span>
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {selectedProject.results}
                  </p>
                </div>
              </div>

              {/* Gallery Screenshots */}
              {selectedProject.screenshots.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-foreground uppercase tracking-wider">
                    Project Screenshot Gallery
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {selectedProject.screenshots.map((url, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-border overflow-hidden bg-neutral-900 aspect-video shadow-md hover:border-indigo-500/20 transition-colors"
                      >
                        <img src={url} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Narrative description */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-foreground uppercase tracking-wider">
                  Detailed Case Study Breakdown
                </h4>
                <p className="text-xs leading-relaxed text-muted-foreground bg-muted/20 border border-border p-4 rounded-2xl whitespace-pre-wrap">
                  {selectedProject.description}
                </p>
              </div>
            </div>

            {/* Footer Actions */}
            <div className="p-4 bg-neutral-950 border-t border-border flex gap-3 shrink-0">
              <button
                onClick={() => setSelectedProject(null)}
                className="flex-1 py-2.5 px-4 border border-border hover:bg-foreground/5 rounded-xl text-xs font-semibold text-muted-foreground hover:text-foreground transition-colors"
              >
                Close Case Study
              </button>


              {selectedProject.liveUrl && (
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-4 bg-primary hover:bg-primary/90 text-white rounded-xl text-xs font-semibold transition-all flex items-center justify-center gap-1.5"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live App</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
