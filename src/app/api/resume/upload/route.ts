import { auth } from "@/auth";
import { NextResponse } from "next/server";
import { writeFile } from "fs/promises";
import { join } from "path";

export async function POST(request: Request) {
  try {
    // 1. Authenticate user
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
    }

    // 2. Parse form data
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    if (file.type !== "application/pdf" && !file.name.endsWith(".pdf")) {
      return NextResponse.json({ error: "Only PDF files are allowed" }, { status: 400 });
    }

    // 3. Save file to public folder
    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const publicPath = join(process.cwd(), "public", "Utsav_Jetani_Resume.pdf");
    await writeFile(publicPath, buffer);

    return NextResponse.json({ success: true, url: "/Utsav_Jetani_Resume.pdf" });
  } catch (error) {
    console.error("Failed to upload resume file:", error);
    return NextResponse.json({ error: "Upload failed on server" }, { status: 500 });
  }
}
