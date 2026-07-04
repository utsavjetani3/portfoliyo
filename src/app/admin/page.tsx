import React from "react";
import { db, isDbConnected } from "@/lib/db";
import { DashboardClient } from "@/components/admin/DashboardClient";
import { MOCK_PROJECTS, MOCK_TESTIMONIALS } from "@/lib/mockData";

export const revalidate = 0; // Disable server caching to load fresh stats

export const metadata = {
  title: "Admin Dashboard | Utsav Jetani Portfolio",
  description: "Administrative analytics dashboard for portfolio platform.",
};

export default async function AdminPage() {
  let stats: any;
  let chartData: any[] = [];
  let serializedRecentLeads: any[] = [];

  const useMockFallback = !isDbConnected();

  if (!useMockFallback) {
    try {
      // 1. Fetch counts
      const totalProjects = await db.project.count();
      const totalLeads = await db.lead.count();
      const totalTestimonials = await db.testimonial.count();
      
      const resume = await db.resume.findFirst({ where: { active: true } });
      const resumeDownloads = resume?.downloadCount || 0;

      // 2. Fetch recent contact logs
      const recentLeads = await db.lead.findMany({
        orderBy: { createdAt: "desc" },
        take: 5,
      });

      // 3. Fetch past 7 days statistics
      const analyticsStats = await db.analyticsStat.findMany({
        orderBy: { date: "asc" },
        take: 7,
      });

      // 4. Calculate total visitors & page views
      let totalVisitors = 0;
      let totalPageViews = 0;
      
      analyticsStats.forEach((stat) => {
        totalVisitors += stat.visitors;
        totalPageViews += stat.pageViews;
      });

      // Format chart entries
      chartData = analyticsStats.map((stat) => ({
        name: new Date(stat.date).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
        Visitors: stat.visitors,
        Views: stat.pageViews,
        Leads: stat.leadSubmits,
      }));

      stats = {
        totalProjects,
        totalLeads,
        totalTestimonials,
        resumeDownloads,
        totalVisitors,
        totalPageViews,
      };

      serializedRecentLeads = recentLeads.map(lead => ({
        id: lead.id,
        name: lead.name,
        email: lead.email,
        subject: lead.subject,
        status: lead.status,
        createdAt: lead.createdAt.toISOString(),
      }));
    } catch (error) {
      console.warn("Dashboard database query failed, using static mock fallback:", error);
      
      // Fallback static metrics
      stats = {
        totalProjects: MOCK_PROJECTS.length,
        totalLeads: 0,
        totalTestimonials: MOCK_TESTIMONIALS.length,
        resumeDownloads: 0,
        totalVisitors: 0,
        totalPageViews: 0,
      };

      // Fallback 7-day chart data
      const now = new Date();
      chartData = Array.from({ length: 7 }).map((_, i) => {
        const date = new Date(now);
        date.setDate(now.getDate() - (6 - i));
        return {
          name: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
          Visitors: 0,
          Views: 0,
          Leads: 0,
        };
      });

      // Fallback recent leads
      serializedRecentLeads = [];
    }
  } else {
    // Fallback static metrics
    stats = {
      totalProjects: MOCK_PROJECTS.length,
      totalLeads: 0,
      totalTestimonials: MOCK_TESTIMONIALS.length,
      resumeDownloads: 0,
      totalVisitors: 0,
      totalPageViews: 0,
    };

    // Fallback 7-day chart data
    const now = new Date();
    chartData = Array.from({ length: 7 }).map((_, i) => {
      const date = new Date(now);
      date.setDate(now.getDate() - (6 - i));
      return {
        name: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        Visitors: 0,
        Views: 0,
        Leads: 0,
      };
    });

    // Fallback recent leads
    serializedRecentLeads = [];
  }

  return (
    <DashboardClient 
      stats={stats} 
      chartData={chartData} 
      recentLeads={serializedRecentLeads} 
    />
  );
}
