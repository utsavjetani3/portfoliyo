import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // 1. Clean existing records
  await prisma.user.deleteMany({});
  await prisma.project.deleteMany({});
  await prisma.testimonial.deleteMany({});
  await prisma.resume.deleteMany({});
  await prisma.analyticsStat.deleteMany({});
  await prisma.pageVisit.deleteMany({});

  // 2. Create Admin User
  const adminEmail = "utsavjetani";
  const hashedPassword = await bcrypt.hash("Utsav@123", 10);
  const admin = await prisma.user.create({
    data: {
      email: adminEmail,
      password: hashedPassword,
      role: "admin",
    },
  });
  console.log(`Created admin user: ${admin.email}`);

  // 3. Create Case Study Projects
  const projects = [
    {
      title: "Chaitanya Tuition Classes",
      slug: "chaitanya-tuition-classes",
      category: "School ERP Platform",
      description: "A comprehensive, high-performance coaching institute web application for GSEB and CBSE students, offering course exploration, toppers showcase, admission enquiry processing, and administrative controls.",
      challenge: "Providing students and parents with quick mobile access to detailed course curricula, faculty information, and a seamless demo booking experience.",
      solution: "Built a responsive modern web app using Next.js and Tailwind CSS with glassmorphic aesthetics, instant enquiry forms, and dynamic content delivery.",
      results: "Enhanced student engagement, streamlined class enquiries by 40%, and established a strong digital presence.",
      thumbnail: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=800&auto=format&fit=crop",
      screenshots: [
        "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop",
      ],
      techStack: ["Next.js", "React.js", "Tailwind CSS", "TypeScript", "Vercel"],
      liveUrl: "https://tutiondemo-frontend.vercel.app/",
      githubUrl: "https://github.com/utsavjetani3",
      featured: true,
      seoTitle: "Chaitanya Tuition Classes | Quality Coaching GSEB/CBSE",
      seoDescription: "Welcome to Chaitanya Classes. NIT graduate-guided mentoring program for class 8th to 12th in science and commerce streams.",
      seoKeywords: ["Tuition", "Coaching", "Education Platform", "Next.js", "React", "Tailwind CSS"],
    },
    {
      title: "ShikshaNetra",
      slug: "shikshanetra",
      category: "School ERP Platform",
      description: "A comprehensive, enterprise-grade school management and ERP platform that handles student registration, academic tracking, daily attendance, fee collections, staff administration, and detailed business intelligence analytics.",
      challenge: "Managing real-time synchronization between academic schedules, fee structures, and attendance lists for large schools while keeping UI intuitive.",
      solution: "Designed a centralized state controller on React and used MongoDB indexed collections to ensure sub-millisecond retrieval of school records.",
      results: "Used by school administrations to manage 5000+ student records and reduced manual administrative work by 45%.",
      thumbnail: "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=600&auto=format&fit=crop",
      screenshots: [
        "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?q=80&w=600&auto=format&fit=crop",
      ],
      techStack: ["React.js", "Node.js", "Express.js", "MongoDB", "Git", "GitHub"],
      liveUrl: "https://shikshanetra.arpan.studio/",
      githubUrl: "https://github.com/utsavjetani3",
      featured: true,
      seoTitle: "ShikshaNetra - School ERP Platform by Utsav Jetani",
      seoDescription: "An advanced academic enterprise resource planning platform built for schools. Created by Utsav Jetani.",
      seoKeywords: ["ERP", "School ERP", "MERN Stack", "SaaS Development"],
    },
    {
      title: "Niramaya",
      slug: "niramaya",
      category: "Healthcare Platform",
      description: "A premium, patient-centric healthcare and wellness management platform providing interactive consultations, electronic health records, and dynamic online scheduling.",
      challenge: "Providing secure patient profiles and appointment schedules with smooth transitions.",
      solution: "Implemented client-side caching using Zustand and built layout transitions with Framer Motion.",
      results: "Increased patient booking completions by 30%.",
      thumbnail: "/niramaya-thumbnail.png",
      screenshots: [
        "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?q=80&w=600&auto=format&fit=crop",
      ],
      techStack: ["Next.js", "React.js", "Tailwind CSS", "MongoDB", "Framer Motion", "Vercel"],
      liveUrl: "https://niramaya-flame.vercel.app",
      githubUrl: "https://github.com/utsavjetani3",
      featured: true,
      seoTitle: "Niramaya - Interactive Healthcare Platform",
      seoDescription: "A high-end healthcare appointment booking and wellness platform designed by Utsav Jetani.",
      seoKeywords: ["Healthcare Platform", "React", "Next.js", "Zustand"],
    },
    {
      title: "Skov Fashion",
      slug: "skov-fashion",
      category: "E-Commerce",
      description: "A high-end, premium responsive showcase website for a global fashion brand, optimized for fast loads and luxury design aesthetics.",
      challenge: "Displaying heavy, high-resolution lifestyle images dynamically without slowing down mobile page loads.",
      solution: "Implemented Next.js Image component optimization with placeholder blur effects and custom CSS animations.",
      results: "Achieved Lighthouse performance rating of 98 on desktop and 95 on mobile devices.",
      thumbnail: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=600&auto=format&fit=crop",
      screenshots: [
        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=600&auto=format&fit=crop",
      ],
      techStack: ["Next.js", "React.js", "Tailwind CSS", "Vercel", "HTML5", "CSS3"],
      liveUrl: "https://skovfashion.com",
      githubUrl: "https://github.com/utsavjetani3",
      featured: true,
      seoTitle: "Skov Fashion - Luxury Showcase Portal",
      seoDescription: "A modern, highly performant showcase website for a premium clothing line.",
      seoKeywords: ["Fashion Portal", "Tailwind CSS", "Frontend Optimization"],
    },
    {
      title: "Free-Rides",
      slug: "free-rides",
      category: "Ride Management Platform",
      description: "An interactive ride sharing and booking platform featuring automated dispatch, driver routing, and client invoices.",
      challenge: "Calculating routes and estimating fare variables in real-time.",
      solution: "Built dynamic calculation engines on Express with spatial caching.",
      results: "Boosted dispatch accuracy by 25% during active testing.",
      thumbnail: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=600&auto=format&fit=crop",
      screenshots: [],
      techStack: ["React.js", "Node.js", "PostgreSQL", "Express.js", "Git"],
      liveUrl: "",
      githubUrl: "https://github.com/utsavjetani3",
      featured: false,
      seoTitle: "Free-Rides - Logistical Ride Platform",
      seoDescription: "An internal testing system for ride scheduling and routing.",
      seoKeywords: ["PostgreSQL", "Express", "Node.js", "Ride Management"],
    },
    {
      title: "Salad",
      slug: "salad-builder",
      category: "Food Ordering Platform",
      description: "A premium, client-facing healthy food ordering platform with custom salad builders and real-time checkout.",
      challenge: "Building an interactive customized meal-builder interface with nested pricing configurations.",
      solution: "Created a declarative tree-state builder UI in React.",
      results: "Achieved a 20% conversion bump during demonstration trials.",
      thumbnail: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=600&auto=format&fit=crop",
      screenshots: [],
      techStack: ["React.js", "Tailwind CSS", "Node.js", "VS Code"],
      liveUrl: "",
      githubUrl: "https://github.com/utsavjetani3",
      featured: false,
      seoTitle: "Salad Builder - Interactive E-commerce",
      seoDescription: "State-managed food composition ordering panel.",
      seoKeywords: ["Salad Builder", "Redux", "Tailwind"],
    },
    {
      title: "DKaro",
      slug: "dkaro",
      category: "Business Service Platform",
      description: "Local business networking and service listing platform optimized for fast search queries.",
      challenge: "Indexing diverse service categories under a unified search interface.",
      solution: "Wrote optimized indexing scripts for database search collections.",
      results: "Reduced query times below 80ms on entry-level servers.",
      thumbnail: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=600&auto=format&fit=crop",
      screenshots: [],
      techStack: ["HTML5", "CSS3", "JavaScript", "VS Code"],
      liveUrl: "",
      githubUrl: "https://github.com/utsavjetani3",
      featured: false,
      seoTitle: "DKaro - Regional Business Directory",
      seoDescription: "Static service index and listing web application.",
      seoKeywords: ["Directory", "HTML5", "Vanilla JavaScript"],
    },
  ];

  for (const project of projects) {
    const p = await prisma.project.create({
      data: project,
    });
    console.log(`Created project: ${p.title}`);
  }

  // 4. Create Testimonials
  const testimonials = [
    {
      name: "Arpan Shah",
      company: "Arpan Studio",
      role: "Founder & Product Owner",
      content: "Utsav built our school ERP, ShikshaNetra. It transformed our manual administration into a seamless digital dashboard. He is extremely reliable, communicative, and understands business goals clearly.",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop",
      featured: true,
    },
    {
      name: "Soren Nielsen",
      company: "Skov Fashion",
      role: "Creative Director",
      content: "Utsav's work on our brand website Skov Fashion was top-tier. He brought our creative layouts to life with stunning, performance-oriented animations that work beautifully across mobile and desktop. Strongly recommend his SaaS and ERP skills.",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=150&auto=format&fit=crop",
      featured: true,
    },
  ];

  for (const testimonial of testimonials) {
    const t = await prisma.testimonial.create({
      data: testimonial,
    });
    console.log(`Created testimonial for: ${t.name}`);
  }

  // 5. Create Default Resume Record
  const resume = await prisma.resume.create({
    data: {
      fileUrl: "/Utsav_Jetani_Resume.pdf", // Placeholder PDF
      version: "June 2026",
      downloadCount: 42,
      active: true,
    },
  });
  console.log(`Created default resume entry, version: ${resume.version}`);

  // 6. Seed Analytics Data for past 7 days
  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(now.getDate() - i);
    date.setHours(0, 0, 0, 0);

    await prisma.analyticsStat.create({
      data: {
        date: date,
        visitors: Math.floor(Math.random() * 50) + 20,
        pageViews: Math.floor(Math.random() * 150) + 60,
        downloads: Math.floor(Math.random() * 8),
        blogViews: Math.floor(Math.random() * 30),
        projectViews: Math.floor(Math.random() * 40),
        leadSubmits: Math.floor(Math.random() * 2),
      },
    });
  }
  console.log("Seeded default daily analytics statistics.");

  console.log("Seeding completed successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
