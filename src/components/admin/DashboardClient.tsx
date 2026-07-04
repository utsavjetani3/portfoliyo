"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from "recharts";
import {
  Users,
  Eye,
  Inbox,
  Download,
  Briefcase,
  FileText,
  ArrowRight,
  TrendingUp
} from "lucide-react";
import { cn, formatDate } from "@/lib/utils";

interface Stats {
  totalProjects: number;
  totalLeads: number;
  totalTestimonials: number;
  resumeDownloads: number;
  totalVisitors: number;
  totalPageViews: number;
}

interface ChartEntry {
  name: string;
  Visitors: number;
  Views: number;
  Leads: number;
}

interface SerializedLead {
  id: string;
  name: string;
  email: string;
  subject: string;
  status: string;
  createdAt: string;
}

interface DashboardClientProps {
  stats: Stats;
  chartData: ChartEntry[];
  recentLeads: SerializedLead[];
}

export function DashboardClient({ stats, chartData, recentLeads }: DashboardClientProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const cardItems = [
    {
      name: "Total Visitors",
      value: stats.totalVisitors,
      icon: Users,
      color: "text-blue-600 bg-blue-50 border-blue-100",
    },
    {
      name: "Page Views",
      value: stats.totalPageViews,
      icon: Eye,
      color: "text-emerald-600 bg-emerald-50 border-emerald-100",
    },
    {
      name: "Leads Generated",
      value: stats.totalLeads,
      icon: Inbox,
      color: "text-indigo-600 bg-indigo-50 border-indigo-100",
    },
    {
      name: "Resume Downloads",
      value: stats.resumeDownloads,
      icon: Download,
      color: "text-purple-600 bg-purple-50 border-purple-100",
      href: "/admin/resume",
    },
    {
      name: "Live Projects",
      value: stats.totalProjects,
      icon: Briefcase,
      color: "text-amber-600 bg-amber-50 border-amber-100",
      href: "/admin/projects",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Upper Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-indigo-50 to-transparent p-6 rounded-2xl border border-neutral-200 relative overflow-hidden">
        <div className="space-y-1 z-10">
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-800 flex items-center gap-2">
            <span>Welcome back, Utsav</span>
            <span className="text-xl">👋</span>
          </h1>
          <p className="text-sm text-neutral-500">
            Here's what is happening across your portfolio platform today.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 bg-emerald-50 border border-emerald-100 py-1.5 px-3 rounded-full shrink-0 max-w-fit">
          <TrendingUp className="w-4 h-4" />
          <span>Platform Active</span>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {cardItems.map((card, i) => {
          const Icon = card.icon;
          const Wrapper = card.href ? Link : "div";

          return (
            <Wrapper
              key={card.name}
              href={card.href || "#"}
              className={cn(
                "glass bg-white p-5 rounded-2xl border border-neutral-200 flex flex-col gap-3 shadow-sm transition-all duration-200 select-none",
                card.href && "hover:border-indigo-500/30 hover:bg-neutral-50 cursor-pointer"
              )}
            >
              <div className="flex justify-between items-center">
                <span className="text-[11px] font-semibold text-neutral-400 uppercase tracking-wider">
                  {card.name}
                </span>
                <div className={cn("p-1.5 rounded-lg border text-xs shrink-0", card.color)}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>
              <div>
                <h3 className="text-2xl font-extrabold tracking-tight text-neutral-800">
                  {card.value}
                </h3>
              </div>
            </Wrapper>
          );
        })}
      </div>

      {/* Analytics Visualization Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Charts Panel */}
        <div className="lg:col-span-2 glass bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm flex flex-col gap-4">
          <div>
            <h3 className="text-base font-bold text-neutral-800">Visitor & Pageview Trends</h3>
            <p className="text-xs text-neutral-500">
              Interactive visualization of traffic and lead conversions for the past 7 days.
            </p>
          </div>

          <div className="h-[300px] w-full mt-4">
            {mounted ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={chartData}
                  margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
                >
                  <defs>
                    <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="colorVisitors" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
                  <XAxis
                    dataKey="name"
                    stroke="#737373"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <YAxis
                    stroke="#737373"
                    fontSize={11}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#ffffff",
                      border: "1px solid rgba(0,0,0,0.08)",
                      borderRadius: "12px",
                      color: "#1f2937",
                      fontSize: "12px",
                    }}
                  />
                  <Legend
                    verticalAlign="top"
                    height={36}
                    iconSize={8}
                    iconType="circle"
                    wrapperStyle={{ fontSize: "11px" }}
                  />
                  <Area
                    type="monotone"
                    dataKey="Views"
                    stroke="#6366f1"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorViews)"
                  />
                  <Area
                    type="monotone"
                    dataKey="Visitors"
                    stroke="#0ea5e9"
                    strokeWidth={2}
                    fillOpacity={1}
                    fill="url(#colorVisitors)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="w-full h-full bg-neutral-50 animate-pulse rounded-xl flex items-center justify-center text-xs text-neutral-500 border border-neutral-200">
                Loading analytics visualization...
              </div>
            )}
          </div>
        </div>

        {/* Recent CRM activity panel */}
        <div className="glass bg-white p-6 rounded-2xl border border-neutral-200 shadow-sm flex flex-col gap-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-base font-bold text-neutral-800">Recent Leads</h3>
              <p className="text-xs text-neutral-500">Latest business inquiries.</p>
            </div>
          </div>

          <div className="flex-1 flex flex-col gap-3 mt-2">
            {recentLeads.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center text-center py-10 bg-neutral-50 rounded-xl border border-dashed border-neutral-200">
                <Inbox className="w-8 h-8 text-neutral-400 mb-2" />
                <p className="text-xs text-neutral-500">No leads logged yet.</p>
              </div>
            ) : (
              recentLeads.map((lead) => {
                const statusStyles: Record<string, string> = {
                  NEW: "bg-blue-50 text-blue-600 border-blue-100",
                  CONTACTED: "bg-amber-50 text-amber-600 border-amber-100",
                  PROPOSAL_SENT: "bg-purple-50 text-purple-600 border-purple-100",
                  CONVERTED: "bg-green-50 text-green-600 border-green-100",
                  CLOSED: "bg-neutral-50 text-neutral-500 border-neutral-200",
                };

                return (
                  <div
                    key={lead.id}
                    className="flex flex-col gap-2 p-3 bg-neutral-50/50 border border-neutral-200/60 rounded-xl hover:bg-neutral-50 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs font-bold text-neutral-800 truncate max-w-[130px]">
                        {lead.name}
                      </h4>
                      <span className="text-[10px] font-mono text-neutral-500">
                        {formatDate(lead.createdAt)}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-neutral-700 truncate">
                      {lead.subject}
                    </p>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-[10px] text-neutral-500 truncate max-w-[150px]">
                        {lead.email}
                      </span>
                      <span
                        className={cn(
                          "text-[9px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded border shrink-0",
                          statusStyles[lead.status] || "bg-neutral-50"
                        )}
                      >
                        {lead.status.replace("_", " ")}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
