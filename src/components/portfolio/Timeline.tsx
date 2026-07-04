"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Calendar, Award } from "lucide-react";

export function Timeline() {
  const experiences = [
    {
      role: "Web Development Intern",
      company: "Aksharraj Infotech",
      duration: "Internship Period",
      points: [
        "Modern Web Development",
        "React.js Development & State Management",
        "Responsive Mobile-first User Interfaces",
        "Git, GitHub Collaboration workflows",
        "Assisted on live, client ERP systems production releases",
      ],
    },
    {
      role: "Web Designing Intern",
      company: "InfiCloud",
      duration: "Internship Period",
      points: [
        "High-fidelity UI Design compositions",
        "Developed responsive front-facing landing layouts",
        "Utilized HTML5, CSS3, Vanilla JavaScript",
        "Followed modern SaaS visual guidelines (Apple/Linear styles)",
      ],
    },
  ];

  const education = [
    {
      degree: "B.Tech in Computer Science & Engineering",
      institution: "GTU affiliated College",
      duration: "Pursuing - Present",
      details: "Currently expanding full-stack MERN stack abilities with algorithms, software engineering principles, and distributed database systems.",
    },
    {
      degree: "Diploma in Computer Engineering",
      institution: "Gyanmanjari Diploma Engineering College",
      duration: "2022 – 2025",
      details: "GTU university program. Solidified foundational concepts of computer architectures, object-oriented programming, data structures, and database management systems. Graduated with a CGPI of 7.02.",
    },
  ];

  return (
    <section id="timeline" className="py-20 px-6 sm:px-8 max-w-6xl mx-auto select-none">
      <div className="space-y-12">
        {/* Header */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Qualifications & History
          </h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            A chronological timeline of my academic background and industry experience.
          </p>
        </div>

        {/* Double Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          
          {/* Experience Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-xl text-primary font-bold text-xs max-w-fit shadow-sm">
              <Briefcase className="w-3.5 h-3.5" />
              <span>Work Experience</span>
            </div>

            <div className="relative border-l border-border pl-6 ml-3 space-y-8">
              {experiences.map((exp, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full bg-background border-2 border-primary group-hover:bg-primary transition-colors flex items-center justify-center" />

                  <div className="space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h4 className="text-sm sm:text-base font-extrabold text-foreground">
                        {exp.role}
                      </h4>
                      <span className="text-[10px] font-mono text-muted-foreground flex items-center gap-1 shrink-0">
                        <Calendar className="w-3 h-3 text-neutral-500" />
                        {exp.duration}
                      </span>
                    </div>

                    <h5 className="text-xs font-semibold text-primary">{exp.company}</h5>

                    <ul className="list-disc list-inside space-y-1 text-xs text-muted-foreground leading-relaxed pl-1">
                      {exp.points.map((pt, pIdx) => (
                        <li key={pIdx} className="hover:text-foreground transition-colors">
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education Column */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-xl text-purple-400 font-bold text-xs max-w-fit shadow-sm">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Academic Background</span>
            </div>

            <div className="relative border-l border-border pl-6 ml-3 space-y-8">
              {education.map((edu, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline Dot */}
                  <div className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 rounded-full bg-background border-2 border-purple-500 group-hover:bg-purple-500 transition-colors flex items-center justify-center" />

                  <div className="space-y-2">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                      <h4 className="text-sm sm:text-base font-extrabold text-foreground">
                        {edu.degree}
                      </h4>
                      <span className="text-[10px] font-mono text-muted-foreground flex items-center gap-1 shrink-0">
                        <Calendar className="w-3 h-3 text-neutral-500" />
                        {edu.duration}
                      </span>
                    </div>

                    <h5 className="text-xs font-semibold text-purple-400">{edu.institution}</h5>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {edu.details}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
