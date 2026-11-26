"use client";

import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema } from "@/lib/validations";
import { submitContactAction } from "@/lib/actions/contact";
import { useAppState } from "@/lib/store";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Loader2,
  Calendar,
  MessageSquare
} from "lucide-react";
import { z } from "zod";

type ContactFormValues = z.infer<typeof contactFormSchema>;

export function ContactSection() {
  const [loading, setLoading] = useState(false);
  const { addToast } = useAppState();



  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormValues) => {

    setLoading(true);
    try {
      const res = await submitContactAction(data);
      if (res.error) {
        addToast(res.error, "error");
      } else {
        addToast("Message sent successfully. I'll get back to you shortly!", "success");
        reset();
      }
    } catch (err) {
      addToast("A network error occurred. Please try again.", "error");
    } finally {
      setLoading(false);
    }
  };

  const contactDetails = [
    {
      label: "Email Me Directly",
      value: "utsavjetani3@gmail.com",
      href: "mailto:utsavjetani3@gmail.com",
      icon: Mail,
      color: "text-indigo-400 bg-indigo-500/10 border-indigo-500/10",
    },
    {
      label: "Call / Message Me",
      value: "+91 83475 75277",
      href: "tel:+918347575277",
      icon: Phone,
      color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/10",
    },
    {
      label: "Primary Location",
      value: "Bhavnagar, Gujarat, India",
      href: "https://maps.google.com/?q=Bhavnagar,Gujarat,India",
      icon: MapPin,
      color: "text-pink-400 bg-pink-500/10 border-pink-500/10",
    },
  ];

  return (
    <section id="contact" className="py-10 px-6 sm:px-8 max-w-6xl mx-auto select-none border-t border-border/40">
      <div className="space-y-12">
        {/* Header */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-foreground tracking-tight">
            Get In Touch
          </h2>
          <p className="text-sm text-muted-foreground max-w-md mx-auto">
            Have a project in mind, looking for a consultation, or wanting to hire a SaaS developer? Let's talk!
          </p>
        </div>

        {/* Double Column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
          
          {/* Details Column */}
          <div className="lg:col-span-2 space-y-4">
            {contactDetails.map((detail, idx) => {
              const Icon = detail.icon;
              return (
                <a
                  key={idx}
                  href={detail.href}
                  target={detail.icon === MapPin ? "_blank" : undefined}
                  rel={detail.icon === MapPin ? "noopener noreferrer" : undefined}
                  className="glass p-5 rounded-2xl border border-border flex items-center gap-4 shadow-sm bg-muted/5 hover:border-indigo-500/20 hover:bg-muted/10 transition-all cursor-pointer group"
                >
                  <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 ${detail.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                      {detail.label}
                    </span>
                    <h4 className="text-sm font-bold text-foreground truncate group-hover:text-primary transition-colors mt-0.5">
                      {detail.value}
                    </h4>
                  </div>
                </a>
              );
            })}

            {/* Quick response note */}
            <div className="bg-primary/5 border border-primary/10 p-5 rounded-2xl space-y-2">
              <h4 className="text-xs font-bold text-primary flex items-center gap-1.5 uppercase tracking-wider">
                <Calendar className="w-4 h-4" />
                <span>Response SLA</span>
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                I typically respond to inquiries within 12-24 hours. For urgent projects or consultations, feel free to reach out directly via call or email.
              </p>
            </div>
          </div>

          {/* Form Column */}
          <div className="lg:col-span-3 glass p-6 sm:p-8 rounded-3xl border border-border shadow-xl bg-muted/5">
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-400">Name</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    disabled={loading}
                    className="w-full bg-[#121212]/30 border border-border/80 rounded-xl py-2 px-3 text-xs text-foreground placeholder:text-neutral-600 focus:outline-none focus:border-indigo-500/50"
                    {...register("name")}
                  />
                  {errors.name && <p className="text-[10px] text-red-500">{errors.name.message}</p>}
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-400">Email Address</label>
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    disabled={loading}
                    className="w-full bg-[#121212]/30 border border-border/80 rounded-xl py-2 px-3 text-xs text-foreground placeholder:text-neutral-600 focus:outline-none focus:border-indigo-500/50"
                    {...register("email")}
                  />
                  {errors.email && <p className="text-[10px] text-red-500">{errors.email.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Phone */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-400">Phone (Optional)</label>
                  <input
                    type="text"
                    placeholder="Enter your phone number"
                    disabled={loading}
                    className="w-full bg-[#121212]/30 border border-border/80 rounded-xl py-2 px-3 text-xs text-foreground placeholder:text-neutral-600 focus:outline-none focus:border-indigo-500/50"
                    {...register("phone")}
                  />
                  {errors.phone && <p className="text-[10px] text-red-500">{errors.phone.message}</p>}
                </div>

                {/* Subject */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-neutral-400">Subject</label>
                  <input
                    type="text"
                    placeholder="Enter subject"
                    disabled={loading}
                    className="w-full bg-[#121212]/30 border border-border/80 rounded-xl py-2 px-3 text-xs text-foreground placeholder:text-neutral-600 focus:outline-none focus:border-indigo-500/50"
                    {...register("subject")}
                  />
                  {errors.subject && <p className="text-[10px] text-red-500">{errors.subject.message}</p>}
                </div>
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-neutral-400 flex items-center gap-1.5">
                  <MessageSquare className="w-3.5 h-3.5 text-neutral-500" />
                  <span>Message Details</span>
                </label>
                <textarea
                  rows={4}
                  placeholder="Outline your project scope, challenge, or timelines here..."
                  disabled={loading}
                  className="w-full bg-[#121212]/30 border border-border/80 rounded-xl py-2.5 px-3 text-xs text-foreground placeholder:text-neutral-600 focus:outline-none focus:border-indigo-500/50 resize-none"
                  {...register("message")}
                />
                {errors.message && <p className="text-[10px] text-red-500">{errors.message.message}</p>}
              </div>


              {/* Submit CTA */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 px-4 bg-primary hover:bg-primary/95 disabled:opacity-50 text-white text-xs font-bold rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Sending Proposal...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
