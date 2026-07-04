import { z } from "zod";

// Authentication
export const loginSchema = z.object({
  email: z.string().min(3, "Username must be at least 3 characters"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

// Contact Form / Leads
export const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional().or(z.literal("")),
  subject: z.string().min(5, "Subject must be at least 5 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

// Project CMS
export const projectSchema = z.object({
  title: z.string().min(3, "Title must be at least 3 characters"),
  category: z.enum(["School ERP Platform", "Healthcare Platform", "Fashion Website", "Ride Management Platform", "Food Ordering Platform", "Business Service Platform", "ERP", "SaaS", "Healthcare", "E-Commerce", "Business", "Dashboard", "Other"]),
  description: z.string().min(10, "Description must be at least 10 characters"),
  challenge: z.string().min(10, "Challenge description must be at least 10 characters"),
  solution: z.string().min(10, "Solution description must be at least 10 characters"),
  results: z.string().min(10, "Results description must be at least 10 characters"),
  thumbnail: z.string().url("Please upload or provide a valid thumbnail URL"),
  screenshots: z.array(z.string().url()).min(0),
  techStack: z.array(z.string()).min(1, "Please add at least one technology"),
  liveUrl: z.string().url("Please enter a valid live URL").optional().or(z.literal("")),
  githubUrl: z.string().url("Please enter a valid GitHub URL").optional().or(z.literal("")),
  featured: z.boolean(),
  seoTitle: z.string().optional().or(z.literal("")),
  seoDescription: z.string().optional().or(z.literal("")),
  seoKeywords: z.array(z.string()).optional(),
});


// Testimonial CMS
export const testimonialSchema = z.object({
  name: z.string().min(2, "Client name must be at least 2 characters"),
  company: z.string().min(2, "Company name must be at least 2 characters"),
  role: z.string().min(2, "Client role must be at least 2 characters"),
  content: z.string().min(10, "Testimonial content must be at least 10 characters"),
  avatar: z.string().url("Please provide a valid avatar URL").optional().or(z.literal("")),
  featured: z.boolean(),
});

// Resume CMS
export const resumeSchema = z.object({
  fileUrl: z.string().url("Please upload or provide a valid PDF URL"),
  version: z.string().min(3, "Version label is required (e.g. 'June 2026')"),
  active: z.boolean(),
});

// Lead Status Update
export const leadStatusSchema = z.object({
  status: z.enum(["NEW", "CONTACTED", "PROPOSAL_SENT", "CONVERTED", "CLOSED"]),
});

// Lead Notes Update
export const leadNotesSchema = z.object({
  note: z.string().min(1, "Note content cannot be empty"),
});
