import React from "react";
import { db, isDbConnected } from "@/lib/db";
import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { About } from "@/components/portfolio/About";
import { Timeline } from "@/components/portfolio/Timeline";
import { Skills } from "@/components/portfolio/Skills";
import { Services } from "@/components/portfolio/Services";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { ContactSection } from "@/components/portfolio/ContactSection";
import { Footer } from "@/components/portfolio/Footer";
import { getLocalProjects } from "@/lib/localDb";

export const revalidate = 0; // Load fresh projects and data from the database on every request

export default async function HomePage() {
  let resume = null;
  let projects: any[] = [];

  const useMockFallback = !isDbConnected();

  if (!useMockFallback) {
    try {
      resume = await db.resume.findFirst({ where: { active: true } });
      projects = await db.project.findMany({
        orderBy: { createdAt: "desc" },
      });
    } catch (error) {
      console.warn("Database connection failed. Using local storage fallback.");
      projects = getLocalProjects();
    }
  } else {
    projects = getLocalProjects();
  }

  const resumeUrl = resume?.fileUrl || "/api/resume/download";
  const resumeVersion = resume?.version || "June 2026";

  const serializedProjects = projects.map((p: any) => ({
    id: p.id,
    title: p.title,
    slug: p.slug,
    category: p.category,
    description: p.description,
    challenge: p.challenge,
    solution: p.solution,
    results: p.results,
    thumbnail: p.thumbnail,
    screenshots: p.screenshots,
    techStack: p.techStack,
    liveUrl: p.liveUrl || "",
    githubUrl: p.githubUrl || "",
    featured: p.featured,
  }));

  return (
    <div className="relative min-h-[100vh] flex flex-col overflow-x-hidden">
      {/* Background Mesh */}
      <div className="mesh-bg" />

      {/* Header Navigation */}
      <Navbar />

      {/* Main Page Layout */}
      <main className="flex-1">
        <Hero resumeUrl={resumeUrl} resumeVersion={resumeVersion} />
        <About />
        <Timeline />
        <Skills />
        <Services />
        <ProjectsSection projects={serializedProjects} />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
