import { NextRequest, NextResponse } from "next/server";
import { db, isDbConnected } from "@/lib/db";

export async function POST(req: NextRequest) {
  try {
    if (!isDbConnected()) {
      return NextResponse.json({ success: true, message: "Mock success (DB not connected)" });
    }
    const { event } = await req.json();

    if (!event) {
      return NextResponse.json({ error: "Event parameter is required." }, { status: 400 });
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const stat = await db.analyticsStat.findFirst({
      where: { date: today },
    });

    // Determine field increment mapping based on type
    const incrementField: Record<string, any> = {};
    if (event === "download") incrementField.downloads = { increment: 1 };
    else if (event === "project_view") incrementField.projectViews = { increment: 1 };
    else if (event === "lead_submit") incrementField.leadSubmits = { increment: 1 };
    else {
      return NextResponse.json({ error: "Unknown event descriptor type." }, { status: 400 });
    }

    if (stat) {
      await db.analyticsStat.update({
        where: { id: stat.id },
        data: incrementField,
      });
    } else {
      const initialFields: Record<string, number> = {
        downloads: 0,
        projectViews: 0,
        leadSubmits: 0,
      };
      if (event === "download") initialFields.downloads = 1;
      else if (event === "project_view") initialFields.projectViews = 1;
      else if (event === "lead_submit") initialFields.leadSubmits = 1;

      await db.analyticsStat.create({
        data: {
          date: today,
          ...initialFields,
        },
      });
    }

    return NextResponse.json({ success: true });
  } catch (err: any) {
    console.error("Custom analytics event logger failed:", err);
    return NextResponse.json({ error: err.message || "Failed to log event." }, { status: 500 });
  }
}
