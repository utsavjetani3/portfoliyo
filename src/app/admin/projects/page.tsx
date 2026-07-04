import React from "react";
import { db, isDbConnected } from "@/lib/db";
import { ProjectsClient } from "@/components/admin/ProjectsClient";
import { getLocalProjects } from "@/lib/localDb";

export const revalidate = 0;

export const metadata = {
  title: "Projects CMS | Utsav Jetani Portfolio",
  description: "Manage case studies and showcase projects on the portfolio.",
};

export default async function ProjectsPage() {
  let serializedProjects;

  const useMockFallback = !isDbConnected();

  if (!useMockFallback) {
    try {
      const projects = await db.project.findMany({
        orderBy: { createdAt: "desc" },
      });

      serializedProjects = projects.map((p) => ({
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
        seoTitle: p.seoTitle || "",
        seoDescription: p.seoDescription || "",
        seoKeywords: p.seoKeywords,
        createdAt: p.createdAt.toISOString(),
      }));
    } catch (error) {
      console.warn("Projects query failed, using local storage fallback:", error);
      serializedProjects = getLocalProjects().map((p) => ({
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
        seoTitle: p.seoTitle || p.title + " Case Study",
        seoDescription: p.seoDescription || p.description,
        seoKeywords: p.seoKeywords || p.techStack,
        createdAt: p.createdAt || new Date().toISOString(),
      }));
    }
  } else {
    serializedProjects = getLocalProjects().map((p) => ({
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
      seoTitle: p.seoTitle || p.title + " Case Study",
      seoDescription: p.seoDescription || p.description,
      seoKeywords: p.seoKeywords || p.techStack,
      createdAt: p.createdAt || new Date().toISOString(),
    }));
  }

  return <ProjectsClient initialProjects={serializedProjects} />;
}
