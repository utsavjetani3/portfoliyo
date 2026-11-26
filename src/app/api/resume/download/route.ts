import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const format = searchParams.get("format") || "pdf";

    // 1. Increment download count in resume record if database is available
    try {
      const resume = await db.resume.findFirst({
        where: { active: true },
      });

      if (resume) {
        await db.resume.update({
          where: { id: resume.id },
          data: {
            downloadCount: {
              increment: 1,
            },
          },
        });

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
    } catch {
      // Safe to ignore if DB is offline/unconfigured
    }

    // 2. Direct download response with attachment headers
    const fileName = format === "docx" ? "Utsav_Jetani_Resume.docx" : "Utsav_Jetani_Resume.pdf";
    const filePath = path.join(process.cwd(), "public", fileName);

    if (fs.existsSync(filePath)) {
      const fileBuffer = fs.readFileSync(filePath);
      const contentType =
        format === "docx"
          ? "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
          : "application/pdf";

      return new NextResponse(fileBuffer, {
        headers: {
          "Content-Disposition": `attachment; filename="${fileName}"`,
          "Content-Type": contentType,
          "Content-Length": fileBuffer.length.toString(),
        },
      });
    }

    // Fallback redirect if file not directly read
    return NextResponse.redirect(new URL(`/${fileName}`, request.url));
  } catch (error) {
    console.error("Resume download endpoint failed:", error);
    return NextResponse.redirect(new URL("/Utsav_Jetani_Resume.pdf", request.url));
  }
}
