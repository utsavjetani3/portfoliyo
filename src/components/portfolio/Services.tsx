"use client";

import React from "react";
import {
  Globe,
  Database,
  Cpu,
  Layers,
  Gauge,
  Settings,
  LayoutGrid,
  Code2,
  Terminal,
  ShieldCheck
} from "lucide-react";

export function Services() {
  const services = [
    {
      title: "Full Stack Web Development",
      description: "Complete, end-to-end design and deployment of modern, responsive websites using the latest technology architectures.",
      icon: Globe,
      color: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    },
    {
      title: "MERN Stack Development",
      description: "Custom single-page web applications and interactive portals using React, Node.js, Express, and MongoDB.",
      icon: Code2,
      color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/20",
    },
    {
      title: "SaaS Development",
      description: "Build robust Software-as-a-Service tools with integrated subscription engines, multi-tenancy, and secure panels.",
      icon: Layers,
      color: "text-purple-400 bg-purple-500/10 border-purple-500/20",
    },
    {
      title: "ERP Development",
      description: "Academic and business Enterprise Resource Planning platforms featuring student trackers, attendance logs, and staff lists.",
      icon: Cpu,
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    },
    {
      title: "Admin Dashboard Development",
      description: "Secure control hubs containing custom analytics, visual metrics charts, database search tables, and leads CRM tools.",
      icon: LayoutGrid,
      color: "text-amber-400 bg-amber-500/10 border-amber-500/20",
    },
    {
      title: "API Development",
      description: "Create highly performant RESTful APIs featuring JWT validation, request parameters validation, and secure inputs.",
      icon: Terminal,
      color: "text-teal-400 bg-teal-500/10 border-teal-500/20",
    },
    {
      title: "Database Design",
      description: "Optimized data schemas and index modeling in MongoDB and PostgreSQL to ensure lightning fast database queries.",
      icon: Database,
      color: "text-pink-400 bg-pink-500/10 border-pink-500/20",
    },
    {
      title: "Website Optimization",
      description: "Optimizing code assets and image compressions to achieve Lighthouse scoring of 95+ and rapid mobile loading.",
      icon: Gauge,
      color: "text-cyan-400 bg-cyan-500/10 border-cyan-500/20",
    },
    {
      title: "Website Maintenance",
      description: "Routine framework patches, database logs cleaning, backup script setups, and uptime performance checks.",
      icon: Settings,
      color: "text-neutral-400 bg-neutral-500/10 border-neutral-500/20",
    },
    {
      title: "Custom Software Development",
      description: "Solving complex localized business requirements through tailor-made script automation and dashboard portals.",
      icon: ShieldCheck,
      color: "text-rose-400 bg-rose-500/10 border-rose-500/20",
    },
  ];

  return (
    <section id="services" className="py-20 px-6 sm:px-8 max-w-6xl mx-auto select-none">
      <div className="space-y-12">
        {/* Header */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Premium Services
          </h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Professional development options customized for SaaS startups and local enterprises.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            const Icon = service.icon;

            return (
              <div
                key={idx}
                className="glow-card glass p-6 rounded-2xl border border-border flex flex-col gap-4 shadow-md bg-muted/5 transition-all duration-300 hover:border-indigo-500/20"
              >
                <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${service.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div className="space-y-1.5">
                  <h4 className="text-base font-bold text-foreground">{service.title}</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
