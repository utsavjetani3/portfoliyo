"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useAppState } from "@/lib/store";
import { cn } from "@/lib/utils";
import { Sun, Moon, Search, Menu, X, Laptop } from "lucide-react";

export function Navbar() {
  const { theme, toggleTheme, setCommandMenuOpen } = useAppState();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Education", href: "#timeline" },
    { name: "Skills", href: "#skills" },
    { name: "Services", href: "#services" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300 select-none",
        scrolled
          ? "py-3 bg-background/70 backdrop-blur-md border-b border-border shadow-md"
          : "py-5 bg-transparent"
      )}
    >
      <div className="max-w-7xl w-full mx-auto px-6 sm:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 font-extrabold text-lg tracking-tight text-foreground hover:text-primary transition-colors"
        >
          <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
            <Laptop className="w-4.5 h-4.5" />
          </div>
          <span>Utsav Jetani</span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-muted/40 border border-border/50 py-1.5 px-2.5 rounded-full glass">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-xs font-semibold text-muted-foreground hover:text-foreground hover:bg-foreground/5 py-1.5 px-3 rounded-full transition-all"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* System Toolbar Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Admin Login */}
          <Link
            href="/admin"
            className="flex items-center gap-1.5 py-1.5 px-3 bg-primary/10 hover:bg-primary/20 border border-primary/20 hover:border-primary/45 text-primary rounded-xl text-[11px] font-bold transition-all cursor-pointer shadow-sm hover:shadow-primary/5"
            title="Admin Dashboard Portal"
          >
            <Laptop className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Admin Login</span>
          </Link>


          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="p-2 bg-muted/60 border border-border/60 hover:border-foreground/20 text-muted-foreground hover:text-foreground rounded-xl transition-all cursor-pointer"
            title={theme === "dark" ? "Activate Light Mode" : "Activate Dark Mode"}
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[60px] bg-background/95 backdrop-blur-md border-b border-border p-6 shadow-2xl flex flex-col gap-4 animate-fade-in select-none">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-semibold text-muted-foreground hover:text-foreground hover:bg-foreground/5 py-2 px-4 rounded-xl transition-all"
              >
                {link.name}
              </a>
            ))}
            <div className="w-full h-px bg-border/60 my-1" />
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-primary/10 border border-primary/20 text-primary text-sm font-bold rounded-xl hover:bg-primary/20 transition-all text-center"
            >
              <Laptop className="w-4 h-4" />
              <span>Admin Login</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
