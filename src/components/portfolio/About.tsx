"use client";

import React from "react";
import { MapPin, Code, Cpu, Award } from "lucide-react";

export function About() {
  const stats = [
    {
      label: "Based In",
      value: "Bhavnagar, Gujarat",
      icon: MapPin,
      color: "text-red-400 bg-red-500/10 border-red-500/10",
    },
    {
      label: "Expertise",
      value: "MERN & SaaS Stack",
      icon: Code,
      color: "text-blue-400 bg-blue-500/10 border-blue-500/10",
    },
    {
      label: "ERP Architectures",
      value: "ShikshaNetra Build",
      icon: Cpu,
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/10",
    },
    {
      label: "Client Focus",
      value: "SaaS Conversions",
      icon: Award,
      color: "text-purple-400 bg-purple-500/10 border-purple-500/10",
    },
  ];

  return (
    <section id="about" className="py-20 px-6 sm:px-8 max-w-6xl mx-auto select-none">
      <div className="space-y-12">
        {/* Section Header */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            About Me
          </h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Get to know my story, technology focus, and developer background.
          </p>
        </div>

        {/* Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">
          {/* Narrative Card */}
          <div className="lg:col-span-3 glass p-8 rounded-3xl border border-border flex flex-col justify-center gap-6 shadow-xl relative overflow-hidden bg-muted/10">
            <div className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed font-medium">
              <p>
                I am a passionate{" "}
                <strong className="text-foreground font-bold">Full Stack Developer</strong> focused on
                building scalable web applications, custom enterprise ERP systems, SaaS platforms, and
                custom software solutions.
              </p>
              <p>
                I enjoy solving real-world business problems through clean codebase architectures and
                creating high-performance, responsive user experiences using React, Next.js, Node.js,
                MongoDB, PostgreSQL, and modern cloud deployment stacks.
              </p>
              <p>
                I continuously learn and improve while building products that create measurable impact for
                clients, school networks, and SaaS founders.
              </p>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div
                  key={idx}
                  className="glass p-5 rounded-2xl border border-border flex flex-col gap-3 shadow-md bg-muted/10 hover:border-indigo-500/20 transition-colors"
                >
                  <div className={`w-8 h-8 rounded-lg border flex items-center justify-center shrink-0 ${stat.color}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                      {stat.label}
                    </span>
                    <h4 className="text-sm font-bold text-foreground mt-0.5">{stat.value}</h4>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
