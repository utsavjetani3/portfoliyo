import React from "react";
import { db, isDbConnected } from "@/lib/db";
import { TestimonialsClient } from "@/components/admin/TestimonialsClient";
import { MOCK_TESTIMONIALS } from "@/lib/mockData";

export const revalidate = 0;

export const metadata = {
  title: "Testimonials CMS | Utsav Jetani Portfolio",
  description: "Manage client testimonials and display highlighted remarks.",
};

export default async function TestimonialsPage() {
  let serializedTestimonials;

  const useMockFallback = !isDbConnected();

  if (!useMockFallback) {
    try {
      const testimonials = await db.testimonial.findMany({
        orderBy: { createdAt: "desc" },
      });

      serializedTestimonials = testimonials.map((t) => ({
        id: t.id,
        name: t.name,
        company: t.company,
        role: t.role,
        content: t.content,
        avatar: t.avatar || "",
        featured: t.featured,
        createdAt: t.createdAt.toISOString(),
      }));
    } catch (error) {
      console.warn("Testimonials query failed, using static mock fallback:", error);
      serializedTestimonials = MOCK_TESTIMONIALS.map((t) => ({
        id: t.id,
        name: t.name,
        company: t.company,
        role: t.role,
        content: t.content,
        avatar: t.avatar || "",
        featured: t.featured,
        createdAt: new Date().toISOString(),
      }));
    }
  } else {
    serializedTestimonials = MOCK_TESTIMONIALS.map((t) => ({
      id: t.id,
      name: t.name,
      company: t.company,
      role: t.role,
      content: t.content,
      avatar: t.avatar || "",
      featured: t.featured,
      createdAt: new Date().toISOString(),
    }));
  }

  return <TestimonialsClient initialTestimonials={serializedTestimonials} />;
}
