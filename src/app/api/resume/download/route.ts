import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    // 1. Fetch active resume
    const resume = await db.resume.findFirst({
      where: { active: true },
    });

    const defaultPdf = "/Utsav_Jetani_Resume.pdf";
    const redirectUrl = resume?.fileUrl || defaultPdf;

    if (resume) {
      // 2. Increment download count in resume record
      await db.resume.update({
        where: { id: resume.id },
        data: {
          downloadCount: {
            increment: 1,
          },
        },
      });

      // 3. Log into daily analytics
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const existingStat = await db.analyticsStat.findFirst({
        where: { date: today },
      });

      if (existingStat) {
        await db.analyticsStat.update({
          where: { id: existingStat.id },
          data: { downloads: { increment: 1 } },
        });
      } else {
        await db.analyticsStat.create({
          data: {
            date: today,
            downloads: 1,
          },
        });
      }
    }

    // 4. Redirect browser to PDF host URL (Cloudinary or Github or local)
    return NextResponse.redirect(new URL(redirectUrl, request.url));
  } catch (error) {
    console.error("Resume redirect endpoint failed:", error);
    // Fallback redirect
    return NextResponse.redirect(
      new URL("/Utsav_Jetani_Resume.pdf", request.url)
    );
  }
}
