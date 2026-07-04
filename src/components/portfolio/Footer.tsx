"use client";

import React from "react";
import Link from "next/link";
import { useAppState } from "@/lib/store";
import { Github, Linkedin, ShieldAlert, ArrowUpRight, Search } from "lucide-react";

export function Footer() {
  const { setCommandMenuOpen } = useAppState();

  const socialLinks = [
    {
      name: "GitHub",
      href: "https://github.com/utsavjetani3",
      icon: Github,
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/utsav-jetani-b5a575277/",
      icon: Linkedin,
    },
  ];

  return (
    <footer className="bg-[#050505] border-t border-border/60 py-10 px-6 sm:px-8 select-none">
      <div className="max-w-6xl w-full mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Info */}
        <div className="flex flex-col items-center md:items-start gap-1">
          <p className="text-xs text-neutral-400 font-medium">
            © {new Date().getFullYear()} Utsav Jetani. All rights reserved.
          </p>
          <p className="text-[10px] text-neutral-500">
            Handcrafted with Next.js 15, Tailwind v4 & Prisma
          </p>
        </div>

        {/* Cmd+K trigger hint */}
        <button
          onClick={() => setCommandMenuOpen(true)}
          className="hidden sm:flex items-center gap-1.5 py-1.5 px-3 bg-neutral-900 border border-white/5 rounded-xl text-[10px] text-neutral-500 hover:text-neutral-300 transition-all cursor-pointer font-mono"
        >
          <Search className="w-3 h-3" />
          <span>Press</span>
          <kbd className="select-none py-0.5 px-1 bg-white/5 border border-white/10 rounded">⌘K</kbd>
          <span>to search everywhere</span>
        </button>

        {/* Links */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-400 hover:text-white transition-colors p-1"
                  title={social.name}
                >
                  <Icon className="w-4.5 h-4.5" />
                </a>
              );
            })}
          </div>

          <span className="w-px h-4 bg-white/10" />

          {/* Admin panel link */}
          <Link
            href="/admin"
            className="flex items-center gap-1.5 text-xs text-neutral-400 hover:text-white transition-colors py-1 px-2.5 rounded bg-white/5 hover:bg-white/10 border border-white/5 font-semibold"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            <span>Admin Portal</span>
          </Link>
        </div>
      </div>
    </footer>
  );
}
