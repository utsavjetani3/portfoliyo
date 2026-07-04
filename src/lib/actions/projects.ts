"use server";

import { db, isDbConnected } from "@/lib/db";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";
import { projectSchema } from "@/lib/validations";
import { getLocalProjects, saveLocalProjects } from "@/lib/localDb";

// Helper to assert admin authentication
async function assertAdmin() {
  const session = await auth();
  if (!session?.user) {
    throw new Error("Unauthorized access. Admin role required.");
  }
}

// Simple slug generator helper
function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function upsertProjectAction(
  projectId: string | null,
  data: any
) {
  try {
    await assertAdmin();

    const validated = projectSchema.safeParse(data);
    if (!validated.success) {
      const fieldErrors = validated.error.flatten().fieldErrors;
      const firstError = Object.values(fieldErrors)[0]?.[0] || "Validation failed.";
      return { error: firstError };
    }

    const projectData = validated.data;
    const slug = generateSlug(projectData.title);

    if (!isDbConnected()) {
      const local = getLocalProjects();
      const finalSlug = slug; // Keep it simple for local files

      if (projectId) {
        // Update local JSON list
        const updated = local.map((p: any) =>
          p.id === projectId ? { ...p, ...projectData, slug: finalSlug } : p
        );
        saveLocalProjects(updated);
      } else {
        // Create new project in local JSON list
        const newProj = {
          id: `local-project-${Date.now()}`,
          ...projectData,
          slug: finalSlug,
          createdAt: new Date().toISOString(),
        };
        saveLocalProjects([newProj, ...local]);
      }

      revalidatePath("/");
      revalidatePath("/admin");
      revalidatePath("/admin/projects");
      return { success: true };
    }

    // Check slug uniqueness
    const existing = await db.project.findFirst({
      where: {
        slug,
        NOT: projectId ? { id: projectId } : undefined,
      },
    });

    const finalSlug = existing ? `${slug}-${Math.floor(Math.random() * 1000)}` : slug;

    if (projectId) {
      // Update
      await db.project.update({
        where: { id: projectId },
        data: {
          ...projectData,
          slug: finalSlug,
        },
      });
    } else {
      // Create
      await db.project.create({
        data: {
          ...projectData,
          slug: finalSlug,
        },
      });
    }

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/admin/projects");
    return { success: true };
  } catch (error: any) {
    console.error("Project upsert action failed:", error);
    return { error: error.message || "Failed to save project record." };
  }
}

export async function toggleProjectFeaturedAction(projectId: string, featured: boolean) {
  try {
    await assertAdmin();

    if (!isDbConnected()) {
      const local = getLocalProjects();
      const updated = local.map((p: any) =>
        p.id === projectId ? { ...p, featured } : p
      );
      saveLocalProjects(updated);

      revalidatePath("/");
      revalidatePath("/admin");
      revalidatePath("/admin/projects");
      return { success: true };
    }

    await db.project.update({
      where: { id: projectId },
      data: { featured },
    });

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/admin/projects");
    return { success: true };
  } catch (error: any) {
    console.error("Failed to toggle project featured status:", error);
    return { error: error.message || "Failed to toggle featured status." };
  }
}

export async function deleteProjectAction(projectId: string) {
  try {
    await assertAdmin();

    if (!isDbConnected()) {
      const local = getLocalProjects();
      const filtered = local.filter((p: any) => p.id !== projectId);
      saveLocalProjects(filtered);

      revalidatePath("/");
      revalidatePath("/admin");
      revalidatePath("/admin/projects");
      return { success: true };
    }

    await db.project.delete({
      where: { id: projectId },
    });

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/admin/projects");
    return { success: true };
  } catch (error: any) {
    console.error("Failed to delete project:", error);
    return { error: error.message || "Failed to delete project record." };
  }
}
