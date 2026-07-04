"use server";

import { db, isDbConnected } from "@/lib/db";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";
import { testimonialSchema } from "@/lib/validations";

// Helper to assert admin authentication
async function assertAdmin() {
  const session = await auth();
  if (!session?.user) {
    throw new Error("Unauthorized access. Admin role required.");
  }
}

export async function upsertTestimonialAction(
  testimonialId: string | null,
  data: any
) {
  try {
    await assertAdmin();

    if (!isDbConnected()) {
      revalidatePath("/");
      revalidatePath("/admin");
      revalidatePath("/admin/testimonials");
      return { success: true };
    }

    const validated = testimonialSchema.safeParse(data);
    if (!validated.success) {
      const fieldErrors = validated.error.flatten().fieldErrors;
      const firstError = Object.values(fieldErrors)[0]?.[0] || "Validation failed.";
      return { error: firstError };
    }

    const testimonialData = validated.data;

    if (testimonialId) {
      // Update
      await db.testimonial.update({
        where: { id: testimonialId },
        data: testimonialData,
      });
    } else {
      // Create
      await db.testimonial.create({
        data: testimonialData,
      });
    }

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/admin/testimonials");
    return { success: true };
  } catch (error: any) {
    console.error("Testimonial upsert action failed:", error);
    return { error: error.message || "Failed to save testimonial." };
  }
}

export async function toggleTestimonialFeaturedAction(testimonialId: string, featured: boolean) {
  try {
    await assertAdmin();

    if (!isDbConnected()) {
      revalidatePath("/");
      revalidatePath("/admin");
      revalidatePath("/admin/testimonials");
      return { success: true };
    }

    await db.testimonial.update({
      where: { id: testimonialId },
      data: { featured },
    });

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/admin/testimonials");
    return { success: true };
  } catch (error: any) {
    console.error("Failed to toggle testimonial featured status:", error);
    return { error: error.message || "Failed to toggle featured status." };
  }
}

export async function deleteTestimonialAction(testimonialId: string) {
  try {
    await assertAdmin();

    if (!isDbConnected()) {
      revalidatePath("/");
      revalidatePath("/admin");
      revalidatePath("/admin/testimonials");
      return { success: true };
    }

    await db.testimonial.delete({
      where: { id: testimonialId },
    });

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/admin/testimonials");
    return { success: true };
  } catch (error: any) {
    console.error("Failed to delete testimonial:", error);
    return { error: error.message || "Failed to delete testimonial record." };
  }
}
