import { NextRequest, NextResponse } from "next/server";
import { db, isDbConnected } from "@/lib/db";
import crypto from "crypto";

export async function POST(req: NextRequest) {
  try {
    if (!isDbConnected()) {
      return NextResponse.json({ success: true, message: "Mock success (DB not connected)", unique: true });
    }
    const { path, referrer, userAgent } = await req.json();

    if (!path) {
      return NextResponse.json({ error: "Path parameter is required." }, { status: 400 });
    }

    // 1. Determine IP Address and hash it for security/anonymity
    const ip = req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "127.0.0.1";
    const todayStr = new Date().toISOString().split("T")[0];
    const ipHash = crypto
      .createHash("sha256")
      .update(`${ip}-${todayStr}`)
      .digest("hex");

    // 2. Identify client device type from User Agent
    let device = "Desktop";
    if (/mobile/i.test(userAgent)) device = "Mobile";
    else if (/tablet/i.test(userAgent)) device = "Tablet";

    // 3. Determine if this page visit is unique today
    const existingVisit = await db.pageVisit.findFirst({
      where: {
        path,
        ipHash,
      },
    });

    const isUniqueVisitor = !existingVisit;

    // Log the visit record
    await db.pageVisit.create({
      data: {
        path,
        ipHash,
        device,
        referrer: referrer || "Direct",
        country: req.headers.get("x-vercel-ip-country") || "Localhost",
      },
    });

    // 4. Update daily statistics aggregator
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const stat = await db.analyticsStat.findFirst({
      where: { date: today },
    });

    if (stat) {
      await db.analyticsStat.update({
        where: { id: stat.id },
        data: {
          pageViews: { increment: 1 },
          visitors: isUniqueVisitor ? { increment: 1 } : undefined,
        },
      });
    } else {
      await db.analyticsStat.create({
        data: {
          date: today,
          pageViews: 1,
          visitors: 1, // First visit is unique
        },
      });
    }

    return NextResponse.json({ success: true, unique: isUniqueVisitor });
  } catch (err: any) {
    console.error("Custom pageview analytics error:", err);
    return NextResponse.json({ error: err.message || "Failed to log pageview." }, { status: 500 });
  }
}
