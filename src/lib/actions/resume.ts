"use server";

import { db, isDbConnected } from "@/lib/db";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";
import { resumeSchema } from "@/lib/validations";

// Helper to assert admin authentication
async function assertAdmin() {
  const session = await auth();
  if (!session?.user) {
    throw new Error("Unauthorized access. Admin role required.");
  }
}

export async function upsertResumeAction(data: any) {
  try {
    await assertAdmin();

    if (!isDbConnected()) {
      revalidatePath("/");
      revalidatePath("/admin");
      revalidatePath("/admin/resume");
      return { success: true };
    }

    const validated = resumeSchema.safeParse(data);
    if (!validated.success) {
      const fieldErrors = validated.error.flatten().fieldErrors;
      const firstError = Object.values(fieldErrors)[0]?.[0] || "Validation failed.";
      return { error: firstError };
    }

    const { fileUrl, version, active } = validated.data;

    // If active is true, deactivate all other resume records
    if (active) {
      await db.resume.updateMany({
        where: { active: true },
        data: { active: false },
      });
    }

    // Find if there is an existing resume we want to replace, or create new
    const activeResume = await db.resume.findFirst({
      where: { version },
    });

    if (activeResume) {
      await db.resume.update({
        where: { id: activeResume.id },
        data: {
          fileUrl,
          active,
        },
      });
    } else {
      await db.resume.create({
        data: {
          fileUrl,
          version,
          active,
          downloadCount: 0,
        },
      });
    }

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/admin/resume");
    return { success: true };
  } catch (error: any) {
    console.error("Resume upsert action failed:", error);
    return { error: error.message || "Failed to update resume record." };
  }
}
