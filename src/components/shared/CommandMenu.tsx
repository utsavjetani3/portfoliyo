"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppState } from "@/lib/store";
import { useRouter } from "next/navigation";
import { Search, Monitor, Moon, Sun, ArrowRight, Laptop, Briefcase, FileText, Mail, ShieldAlert } from "lucide-react";

interface CommandItem {
  id: string;
  title: string;
  category: "Navigation" | "Theme" | "Actions";
  icon: React.ReactNode;
  action: () => void;
}

export function CommandMenu() {
  const { commandMenuOpen, setCommandMenuOpen, toggleTheme } = useAppState();
  const [query, setQuery] = useState("");
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setCommandMenuOpen(!commandMenuOpen);
      }
      if (e.key === "Escape" && commandMenuOpen) {
        setCommandMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [commandMenuOpen, setCommandMenuOpen]);

  useEffect(() => {
    if (commandMenuOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [commandMenuOpen]);

  const navigateTo = (path: string) => {
    router.push(path);
    setCommandMenuOpen(false);
    setQuery("");
  };

  const items: CommandItem[] = [
    {
      id: "nav-home",
      title: "Go to Home Page",
      category: "Navigation",
      icon: <Laptop className="w-4 h-4" />,
      action: () => navigateTo("/"),
    },
    {
      id: "nav-projects",
      title: "View All Projects",
      category: "Navigation",
      icon: <Briefcase className="w-4 h-4" />,
      action: () => navigateTo("/#projects"),
    },
    {
      id: "nav-contact",
      title: "Contact & Hire Me",
      category: "Navigation",
      icon: <Mail className="w-4 h-4" />,
      action: () => navigateTo("/#contact"),
    },
    {
      id: "nav-admin",
      title: "Admin Dashboard Control",
      category: "Navigation",
      icon: <ShieldAlert className="w-4 h-4" />,
      action: () => navigateTo("/admin"),
    },
    {
      id: "theme-toggle",
      title: "Toggle Dark / Light Mode",
      category: "Theme",
      icon: <Monitor className="w-4 h-4" />,
      action: () => {
        toggleTheme();
        setCommandMenuOpen(false);
      },
    },
    {
      id: "action-resume",
      title: "Download Developer Resume",
      category: "Actions",
      icon: <FileText className="w-4 h-4" />,
      action: () => {
        window.open("/api/resume/download", "_blank");
        setCommandMenuOpen(false);
      },
    },
    {
      id: "action-consultation",
      title: "Book Free WhatsApp Consultation",
      category: "Actions",
      icon: <ArrowRight className="w-4 h-4" />,
      action: () => {
        window.open("https://wa.me/918347575277?text=Hi%20Utsav,%20I%20am%20interested%20in%20your%20services!", "_blank");
        setCommandMenuOpen(false);
      },
    },
  ];

  const filteredItems = items.filter((item) =>
    item.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {commandMenuOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCommandMenuOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.15 }}
            ref={containerRef}
            className="w-full max-w-xl glass rounded-2xl border overflow-hidden shadow-2xl z-10 flex flex-col"
          >
            {/* Input Wrapper */}
            <div className="flex items-center gap-3 px-4 border-b py-3.5">
              <Search className="w-5 h-5 text-muted-foreground shrink-0" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Type a command or search..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-transparent border-0 outline-none text-foreground placeholder:text-muted-foreground text-base focus:ring-0 focus:outline-none"
              />
              <kbd className="hidden sm:inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-[350px] overflow-y-auto p-2">
              {filteredItems.length === 0 ? (
                <div className="py-6 text-center text-sm text-muted-foreground">
                  No results found for "{query}"
                </div>
              ) : (
                <>
                  {["Navigation", "Theme", "Actions"].map((category) => {
                    const categoryItems = filteredItems.filter(
                      (item) => item.category === category
                    );
                    if (categoryItems.length === 0) return null;

                    return (
                      <div key={category} className="mb-2">
                        <h4 className="px-3 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                          {category}
                        </h4>
                        <div className="space-y-0.5">
                          {categoryItems.map((item) => (
                            <button
                              key={item.id}
                              onClick={item.action}
                              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-sm text-left hover:bg-accent/50 text-foreground transition-all duration-150 group"
                            >
                              <div className="flex items-center gap-3">
                                <span className="text-muted-foreground group-hover:text-primary transition-colors">
                                  {item.icon}
                                </span>
                                <span>{item.title}</span>
                              </div>
                              <ArrowRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                            </button>
                          ))}
                        </div>
                      </div>
                    );
                  })}
                </>
              )}
            </div>
            
            {/* Footer */}
            <div className="px-4 py-2 bg-muted/30 border-t flex items-center justify-between text-[11px] text-muted-foreground font-mono">
              <span className="hidden sm:inline">Use ↑↓ keys to navigate, Enter to select</span>
              <span>Press Esc to close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
