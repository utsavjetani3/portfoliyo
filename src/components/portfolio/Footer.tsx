"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Github, 
  Linkedin, 
  Twitter, 
  Instagram, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowUp, 
  Laptop
} from "lucide-react";

export function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  const socialLinks = [
    {
      name: "GitHub",
      href: "https://github.com/utsavjetani3",
      icon: Github,
      color: "hover:text-[#24292e] dark:hover:text-white"
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/in/utsav-jetani-b5a575277/",
      icon: Linkedin,
      color: "hover:text-[#0a66c2]"
    },
    {
      name: "Twitter",
      href: "#",
      icon: Twitter,
      color: "hover:text-[#1da1f2]"
    },
    {
      name: "Instagram",
      href: "#",
      icon: Instagram,
      color: "hover:text-[#e1306c]"
    },
  ];

  const quickLinks = [
    { name: "Home", href: "#" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#timeline" },
    { name: "Contact", href: "#contact" }
  ];

  return (
    <>
      <footer className="bg-card/40 dark:bg-card/10 backdrop-blur-md border-t border-border/40 pt-12 pb-8 px-6 sm:px-8 select-none relative z-10">
        <div className="max-w-6xl w-full mx-auto">
          {/* Main Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-border/40">
            {/* Branding Column */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2 font-extrabold text-lg tracking-tight text-foreground">
                <div className="w-8 h-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
                  <Laptop className="w-4.5 h-4.5" />
                </div>
                <span>Utsav Jetani</span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed max-w-sm">
                "Building Secure, Scalable & Modern Web Applications. | Full Stack Developer"
              </p>
              <div className="text-[10px] text-muted-foreground/80">
                <span>Made with ❤️ using React, Tailwind CSS, Node.js</span>
              </div>
            </div>

            {/* Quick Links Column */}
            <div className="md:col-span-3 space-y-4">
              <h4 className="text-xs font-bold text-foreground uppercase tracking-wider">
                🔗 Quick Links
              </h4>
              <ul className="grid grid-cols-2 gap-2 text-xs">
                {quickLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      className="text-muted-foreground hover:text-foreground transition-all duration-200 hover:pl-1 block py-0.5"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact & Socials Column */}
            <div className="md:col-span-4 space-y-4">
              <h4 className="text-xs font-bold text-foreground uppercase tracking-wider">
                📞 Contact Information
              </h4>
              <ul className="space-y-2.5 text-xs text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-indigo-400 shrink-0" />
                  <a href="mailto:utsavjetani3@gmail.com" className="hover:text-foreground transition-colors">
                    utsavjetani3@gmail.com
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                  <a href="tel:+918347575277" className="hover:text-foreground transition-colors">
                    +91 83475 75277
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-pink-400 shrink-0" />
                  <span>Bhavnagar, Gujarat, India</span>
                </li>
              </ul>

              {/* Socials Row */}
              <div className="pt-2 space-y-2">
                <h5 className="text-[10px] font-bold text-foreground uppercase tracking-wider">
                  🌐 Social Media
                </h5>
                <div className="flex items-center gap-3">
                  {socialLinks.map((social) => {
                    const Icon = social.icon;
                    return (
                      <a
                        key={social.name}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`text-muted-foreground transition-all duration-300 p-1.5 rounded-lg bg-muted/30 border border-border/40 hover:scale-105 hover:bg-muted/85 hover:border-foreground/20 hover:shadow-sm ${social.color}`}
                        title={social.name}
                      >
                        <Icon className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom copyright */}
          <div className="pt-6 flex justify-center text-center">
            <p className="text-[11px] text-muted-foreground">
              © {new Date().getFullYear()} Utsav Jetani. All Rights Reserved.
            </p>
          </div>
        </div>
      </footer>

      {/* Floating Back to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 p-2.5 rounded-xl bg-card border border-border/80 text-muted-foreground hover:text-foreground hover:border-primary/50 shadow-lg hover:shadow-primary/10 transition-all cursor-pointer hover:-translate-y-1 active:translate-y-0"
          title="Back to Top"
        >
          <ArrowUp className="w-4.5 h-4.5 animate-bounce" style={{ animationDuration: "3s" }} />
        </button>
      )}
    </>
  );
}

