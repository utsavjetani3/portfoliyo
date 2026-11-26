"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

interface TestimonialItem {
  id: string;
  name: string;
  company: string;
  role: string;
  content: string;
  avatar: string;
  featured: boolean;
}

export function TestimonialsSection({ testimonials }: { testimonials: TestimonialItem[] }) {
  const [activeIndex, setActiveIndex] = useState(0);

  const featuredList = testimonials.filter((t) => t.featured);

  if (featuredList.length === 0) return null;

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % featuredList.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + featuredList.length) % featuredList.length);
  };

  const current = featuredList[activeIndex];

  return (
    <section id="testimonials" className="py-10 px-6 sm:px-8 max-w-4xl mx-auto select-none border-t border-border/40">
      <div className="space-y-12">
        {/* Header */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Client Appreciations
          </h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            What founders, administrators, and creative directors say about working with me.
          </p>
        </div>

        {/* Testimonials Slider */}
        <div className="relative glass p-8 sm:p-12 rounded-3xl border border-border bg-muted/5 shadow-2xl flex flex-col gap-6 items-center text-center max-w-3xl mx-auto overflow-hidden min-h-[250px]">
          <Quote className="w-10 h-10 text-primary/10 shrink-0" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="space-y-6 flex-1"
            >
              <p className="text-sm sm:text-base leading-relaxed text-foreground font-medium italic">
                "{current.content}"
              </p>

              {/* Avatar and Author profile */}
              <div className="flex flex-col items-center gap-2 pt-2">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="w-12 h-12 rounded-full object-cover border border-primary/20 shadow-md bg-neutral-900 shrink-0"
                />
                <div>
                  <h4 className="text-sm font-bold text-foreground">{current.name}</h4>
                  <p className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground">
                    {current.role} at <span className="text-primary font-semibold">{current.company}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slider controls */}
          {featuredList.length > 1 && (
            <div className="flex gap-2.5 mt-4">
              <button
                onClick={prevSlide}
                className="p-2 bg-muted/60 hover:bg-muted border border-border text-muted-foreground hover:text-foreground rounded-xl transition-all cursor-pointer"
              >
                <ChevronLeft className="w-4.5 h-4.5" />
              </button>
              <button
                onClick={nextSlide}
                className="p-2 bg-muted/60 hover:bg-muted border border-border text-muted-foreground hover:text-foreground rounded-xl transition-all cursor-pointer"
              >
                <ChevronRight className="w-4.5 h-4.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
