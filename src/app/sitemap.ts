import { MetadataRoute } from "next";
import { db, isDbConnected } from "@/lib/db";
import { getLocalProjects } from "@/lib/localDb";

export const revalidate = 3600; // Cache sitemap for 1 hour

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://utsavportfolio-uj.vercel.app";

  // 1. Fetch case studies
  let projectEntries: MetadataRoute.Sitemap = [];
  try {
    if (isDbConnected()) {
      const projects = await db.project.findMany({
        select: { slug: true, updatedAt: true },
      });
      projectEntries = projects.map((p) => ({
        url: `${baseUrl}/#projects`,
        lastModified: p.updatedAt,
        changeFrequency: "weekly",
        priority: 0.8,
      }));
    } else {
      const local = getLocalProjects();
      projectEntries = local.map(() => ({
        url: `${baseUrl}/#projects`,
        lastModified: new Date(),
        changeFrequency: "weekly",
        priority: 0.8,
      }));
    }
  } catch (e) {
    // Fallback if query fails
    const local = getLocalProjects();
    projectEntries = local.map(() => ({
      url: `${baseUrl}/#projects`,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 0.8,
    }));
  }

  // 3. Main routes
  const routes = ["", "/login"].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "daily" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  return [...routes, ...projectEntries];
}
