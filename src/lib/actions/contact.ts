"use server";

import { db, isDbConnected } from "@/lib/db";
import { contactFormSchema } from "@/lib/validations";
import { Resend } from "resend";

export async function submitContactAction(data: any) {
  const validated = contactFormSchema.safeParse(data);

  if (!validated.success) {
    const fieldErrors = validated.error.flatten().fieldErrors;
    const firstError = Object.values(fieldErrors)[0]?.[0] || "Validation failed.";
    return { error: firstError };
  }

  if (!isDbConnected()) {
    console.log("Mock lead submission saved successfully (database offline):", validated.data);
    return { success: true };
  }

  const { name, email, phone, subject, message } = validated.data;

  try {
    // 1. Write message as a Lead in MongoDB Atlas database
    const lead = await db.lead.create({
      data: {
        name,
        email,
        phone,
        subject,
        message,
        status: "NEW",
        notes: [],
      },
    });

    // 2. Increment conversion stats in daily analytics tracker
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const existingStat = await db.analyticsStat.findFirst({
      where: { date: today },
    });

    if (existingStat) {
      await db.analyticsStat.update({
        where: { id: existingStat.id },
        data: {
          leadSubmits: { increment: 1 },
          pageViews: { increment: 1 }, // Count form submission as action view
        },
      });
    } else {
      await db.analyticsStat.create({
        data: {
          date: today,
          leadSubmits: 1,
          pageViews: 1,
        },
      });
    }

    // 3. Send email notification using Resend
    const apiKey = process.env.RESEND_API_KEY;
    const adminEmail = process.env.CONTACT_RECEIVER_EMAIL || "utsavjetani3@gmail.com";

    // Only attempt Resend delivery if key is defined and not standard placeholder
    if (apiKey && apiKey !== "re_123456789") {
      try {
        const resend = new Resend(apiKey);
        await resend.emails.send({
          from: "Portfolio Lead <onboarding@resend.dev>",
          to: adminEmail,
          subject: `New Lead: ${subject} from ${name}`,
          html: `
            <div style="font-family: sans-serif; max-width: 600px; padding: 20px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #fafafa;">
              <h2 style="color: #4f46e5; margin-top: 0;">New Inquiry Received!</h2>
              <p style="font-size: 14px; color: #475569;">You have received a new business lead from your developer portfolio platform.</p>
              
              <div style="background-color: #ffffff; padding: 16px; border-radius: 8px; border: 1px solid #cbd5e1; margin-top: 15px;">
                <table style="width: 100%; font-size: 13px; border-collapse: collapse;">
                  <tr>
                    <td style="font-weight: bold; color: #334155; padding-bottom: 8px; width: 80px;">Name:</td>
                    <td style="color: #0f172a; padding-bottom: 8px;">${name}</td>
                  </tr>
                  <tr>
                    <td style="font-weight: bold; color: #334155; padding-bottom: 8px;">Email:</td>
                    <td style="color: #0f172a; padding-bottom: 8px;"><a href="mailto:${email}">${email}</a></td>
                  </tr>
                  <tr>
                    <td style="font-weight: bold; color: #334155; padding-bottom: 8px;">Phone:</td>
                    <td style="color: #0f172a; padding-bottom: 8px;">${phone || "Not provided"}</td>
                  </tr>
                  <tr>
                    <td style="font-weight: bold; color: #334155; padding-bottom: 8px;">Subject:</td>
                    <td style="color: #0f172a; padding-bottom: 8px;">${subject}</td>
                  </tr>
                </table>
              </div>

              <div style="margin-top: 15px;">
                <h4 style="color: #334155; margin-bottom: 6px;">Message content:</h4>
                <p style="background-color: #f1f5f9; padding: 12px; border-radius: 8px; font-size: 13px; color: #1e293b; white-space: pre-wrap; margin-top: 0; line-height: 1.5;">${message}</p>
              </div>

              <p style="font-size: 11px; color: #94a3b8; margin-top: 25px; text-align: center; border-t: 1px solid #e2e8f0; padding-top: 15px;">
                This lead has been saved to your database. You can access it via the <a href="${process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"}/admin">Admin Dashboard</a>.
              </p>
            </div>
          `,
        });
      } catch (emailErr) {
        console.error("Resend API failed to deliver mail:", emailErr);
      }
    } else {
      console.log("Resend API key missing or set to placeholder. Email dispatch skipped, lead logged to database.");
    }

    return { success: true };
  } catch (dbErr: any) {
    console.error("Failed to record lead in database:", dbErr);
    return { error: "Database error. Failed to send message." };
  }
}
