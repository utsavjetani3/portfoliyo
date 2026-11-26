"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Laptop, Database, Cpu, Terminal, Wrench } from "lucide-react";

interface SkillItem {
  name: string;
  level: "Expert" | "Advanced" | "Intermediate";
}

interface SkillCategory {
  title: string;
  icon: React.ComponentType<any>;
  color: string;
  skills: SkillItem[];
}

export function Skills() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const categories: SkillCategory[] = [
    {
      title: "Frontend Stack",
      icon: Laptop,
      color: "text-blue-400 bg-blue-500/10 border-blue-500/10",
      skills: [
        { name: "React.js", level: "Expert" },
        { name: "Next.js 15", level: "Expert" },
        { name: "Tailwind CSS v4", level: "Expert" },
        { name: "JavaScript (ES6+)", level: "Expert" },
        { name: "HTML5 & CSS3", level: "Expert" },
        { name: "TypeScript", level: "Advanced" },
      ],
    },
    {
      title: "Backend Stack",
      icon: Cpu,
      color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/10",
      skills: [
        { name: "Node.js", level: "Expert" },
        { name: "Express.js", level: "Expert" },
        { name: "REST APIs", level: "Expert" },
        { name: "Prisma ORM", level: "Advanced" },
        { name: "Server Actions", level: "Advanced" },
        { name: "NextAuth v5", level: "Advanced" },
      ],
    },
    {
      title: "Databases",
      icon: Database,
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/10",
      skills: [
        { name: "MongoDB", level: "Expert" },
        { name: "PostgreSQL", level: "Advanced" },
        { name: "Mongoose ODM", level: "Expert" },
        { name: "SQL Querying", level: "Advanced" },
      ],
    },
    {
      title: "Programming",
      icon: Terminal,
      color: "text-amber-400 bg-amber-500/10 border-amber-500/10",
      skills: [
        { name: "JavaScript", level: "Expert" },
        { name: "Java", level: "Advanced" },
        { name: "Python", level: "Intermediate" },
      ],
    },
    {
      title: "Tools & Deploy",
      icon: Wrench,
      color: "text-purple-400 bg-purple-500/10 border-purple-500/10",
      skills: [
        { name: "Git & GitHub", level: "Expert" },
        { name: "VS Code", level: "Expert" },
        { name: "Vercel", level: "Expert" },
        { name: "Postman", level: "Expert" },
        { name: "Render", level: "Advanced" },
        { name: "Cloudinary", level: "Advanced" },
      ],
    },
  ];

  return (
    <section id="skills" className="py-10 px-6 sm:px-8 max-w-5xl mx-auto select-none">
      <div className="space-y-12">
        {/* Header */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Technical Skillset
          </h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            My core engineering capabilities divided by specialized categories.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            const isActive = activeTab === idx;

            return (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={cn(
                  "flex items-center gap-2 py-2 px-4 rounded-xl text-xs font-semibold border transition-all cursor-pointer",
                  isActive
                    ? "bg-primary border-primary text-white shadow-lg shadow-primary/25"
                    : "bg-muted/40 border-border text-muted-foreground hover:text-foreground hover:bg-foreground/5"
                )}
              >
                <Icon className="w-4 h-4" />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-4xl mx-auto mt-6">
          {categories[activeTab].skills.map((skill, idx) => {
            const levelColors = {
              Expert: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5",
              Advanced: "text-indigo-400 border-indigo-500/20 bg-indigo-500/5",
              Intermediate: "text-amber-400 border-amber-500/20 bg-amber-500/5",
            };

            return (
              <div
                key={idx}
                className="glow-card glass p-5 rounded-2xl border border-border shadow-md flex items-center justify-between gap-4"
              >
                <div className="space-y-0.5">
                  <h4 className="text-sm font-bold text-foreground">{skill.name}</h4>
                  <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">
                    {skill.level}
                  </span>
                </div>

                <div
                  className={cn(
                    "text-[9px] uppercase font-extrabold tracking-wider px-2 py-0.5 rounded border inline-block select-none",
                    levelColors[skill.level]
                  )}
                >
                  {skill.level}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
