import React from "react";
import { db, isDbConnected } from "@/lib/db";
import { ResumeClient } from "@/components/admin/ResumeClient";

export const revalidate = 0;

export const metadata = {
  title: "Resume CMS | Utsav Jetani Portfolio",
  description: "View resume download metrics and replace active PDF attachments.",
};

export default async function ResumePage() {
  let serializedResume;

  const useMockFallback = !isDbConnected();

  if (!useMockFallback) {
    try {
      const resume = await db.resume.findFirst({
        where: { active: true },
      });

      serializedResume = resume
        ? {
            id: resume.id,
            fileUrl: resume.fileUrl,
            version: resume.version,
            downloadCount: resume.downloadCount,
            active: resume.active,
            createdAt: resume.createdAt.toISOString(),
          }
        : null;
    } catch (error) {
      console.warn("Resume query failed, using static mock fallback:", error);
      serializedResume = {
        id: "mock-resume-1",
        fileUrl: "/Utsav_Jetani_Resume.pdf",
        version: "June 2026",
        downloadCount: 42,
        active: true,
        createdAt: new Date().toISOString(),
      };
    }
  } else {
    serializedResume = {
      id: "mock-resume-1",
      fileUrl: "/Utsav_Jetani_Resume.pdf",
      version: "June 2026",
      downloadCount: 42,
      active: true,
      createdAt: new Date().toISOString(),
    };
  }

  return <ResumeClient initialResume={serializedResume} />;
}
