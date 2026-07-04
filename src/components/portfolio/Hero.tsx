"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, ArrowRight, Download, FileText, CheckCircle } from "lucide-react";

interface HeroProps {
  resumeUrl: string;
  resumeVersion: string;
}

export function Hero({ resumeUrl, resumeVersion }: HeroProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  } as const;

  const badgeItems = [
    "Available for Freelance Work",
    "MERN Stack Developer",
    "SaaS Developer",
    "ERP Developer",
    "Worked on Real Client Projects",
  ];

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center pt-28 pb-16 px-6 sm:px-8 select-none">
      {/* Visual Overlay Orbs */}
      <div className="absolute top-1/4 left-1/3 w-80 h-80 bg-primary/10 rounded-full blur-[90px] animate-pulse-slow pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-[90px] animate-pulse-slow pointer-events-none" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808003_1px,transparent_1px),linear-gradient(to_bottom,#80808003_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl w-full text-center z-10 flex flex-col items-center gap-6"
      >
        {/* Availability / Tag Badge */}
        <motion.div
          variants={itemVariants}
          className="flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-xs font-semibold text-primary shadow-sm"
        >
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span>Open to Global Remote Opportunities</span>
        </motion.div>

        {/* Hero Title Headline */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-foreground leading-[1.1]"
        >
          Hi, I'm <span className="bg-gradient-to-r from-primary via-indigo-400 to-purple-500 bg-clip-text text-transparent">Utsav Jetani</span>
        </motion.h1>

        {/* Hero Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed font-medium"
        >
          I build scalable web applications, SaaS platforms, ERP systems, and business solutions using modern technologies.
        </motion.p>

        {/* Badges Flow */}
        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mt-2"
        >
          {badgeItems.map((badge, idx) => (
            <span
              key={idx}
              className="px-3 py-1 rounded-xl bg-muted/60 border border-border/80 text-xs font-medium text-muted-foreground flex items-center gap-1.5 shadow-sm"
            >
              <CheckCircle className="w-3.5 h-3.5 text-indigo-400" />
              <span>{badge}</span>
            </span>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center gap-4 mt-6 w-full sm:w-auto"
        >
          {/* Main Hire CTA */}
          <a
            href="#contact"
            className="w-full sm:w-auto flex items-center justify-center gap-2 py-3.5 px-6 bg-primary hover:bg-primary/90 active:bg-primary/95 text-white font-bold text-sm rounded-xl transition-all shadow-lg shadow-primary/20 hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Hire Me</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          {/* View Projects CTA */}
          <a
            href="#projects"
            className="w-full sm:w-auto flex items-center justify-center gap-2 py-3.5 px-6 bg-muted hover:bg-muted/90 border border-border text-foreground font-bold text-sm rounded-xl transition-all hover:-translate-y-0.5 active:translate-y-0"
          >
            <Briefcase className="w-4 h-4 text-muted-foreground" />
            <span>View Projects</span>
          </a>

          {/* Resume Download Counter CTA */}
          <a
            href="/api/resume/download"
            target="_blank"
            className="w-full sm:w-auto flex items-center justify-center gap-2 py-3.5 px-6 bg-neutral-900 hover:bg-neutral-800 border border-white/5 text-neutral-300 hover:text-white font-bold text-sm rounded-xl transition-all hover:-translate-y-0.5 active:translate-y-0"
            title={`Download active resume (Version: ${resumeVersion})`}
          >
            <Download className="w-4 h-4 text-neutral-400" />
            <span>Download Resume</span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
