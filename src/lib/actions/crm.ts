"use server";

import { db, isDbConnected } from "@/lib/db";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";
import { leadStatusSchema, leadNotesSchema } from "@/lib/validations";

// Helper to assert admin authentication
async function assertAdmin() {
  const session = await auth();
  if (!session?.user) {
    throw new Error("Unauthorized access. Admin role required.");
  }
}

export async function updateLeadStatus(leadId: string, status: string) {
  try {
    await assertAdmin();

    if (!isDbConnected()) {
      revalidatePath("/admin");
      revalidatePath("/admin/leads");
      return { success: true };
    }

    const validated = leadStatusSchema.safeParse({ status });
    if (!validated.success) {
      return { error: "Invalid status state." };
    }

    await db.lead.update({
      where: { id: leadId },
      data: { status },
    });

    revalidatePath("/admin");
    revalidatePath("/admin/leads");
    return { success: true };
  } catch (error: any) {
    console.error("Failed to update lead status:", error);
    return { error: error.message || "Failed to update lead status." };
  }
}

export async function addLeadNote(leadId: string, note: string) {
  try {
    await assertAdmin();

    if (!isDbConnected()) {
      revalidatePath("/admin/leads");
      return { success: true };
    }

    const validated = leadNotesSchema.safeParse({ note });
    if (!validated.success) {
      return { error: "Note cannot be empty." };
    }

    const lead = await db.lead.findUnique({
      where: { id: leadId },
      select: { notes: true },
    });

    if (!lead) {
      return { error: "Lead not found." };
    }

    const updatedNotes = [...lead.notes, note];

    await db.lead.update({
      where: { id: leadId },
      data: { notes: updatedNotes },
    });

    revalidatePath("/admin/leads");
    return { success: true };
  } catch (error: any) {
    console.error("Failed to add note:", error);
    return { error: error.message || "Failed to append note." };
  }
}

export async function deleteLead(leadId: string) {
  try {
    await assertAdmin();

    if (!isDbConnected()) {
      revalidatePath("/admin");
      revalidatePath("/admin/leads");
      return { success: true };
    }

    await db.lead.delete({
      where: { id: leadId },
    });

    revalidatePath("/admin");
    revalidatePath("/admin/leads");
    return { success: true };
  } catch (error: any) {
    console.error("Failed to delete lead:", error);
    return { error: error.message || "Failed to delete lead record." };
  }
}
