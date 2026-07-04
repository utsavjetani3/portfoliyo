import { MetadataRoute } from "next";
import { db } from "@/lib/db";

export const revalidate = 3600; // Cache sitemap for 1 hour

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "https://utsavjetani.com";

  // 1. Fetch case studies
  let projectEntries: MetadataRoute.Sitemap = [];
  try {
    const projects = await db.project.findMany({
      select: { slug: true, updatedAt: true },
    });
    projectEntries = projects.map((p) => ({
      url: `${baseUrl}/#projects`, // In our design, projects reside on the main page grid
      lastModified: p.updatedAt,
      changeFrequency: "weekly",
      priority: 0.8,
    }));
  } catch (e) {
    console.error("Sitemap projects query failed:", e);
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
