"use server";

import { signIn, signOut } from "@/auth";
import { AuthError } from "next-auth";
import { loginSchema } from "@/lib/validations";

export async function loginAction(prevState: any, formData: FormData) {
  const email = formData.get("email");
  const password = formData.get("password");

  const validatedFields = loginSchema.safeParse({ email, password });

  if (!validatedFields.success) {
    return {
      error: "Please enter a valid email and password.",
    };
  }

  try {
    await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    return { success: true };
  } catch (error) {
    if (error instanceof AuthError) {
      if (error.type === "CredentialsSignin") {
        return { error: "Invalid credentials. Please try again." };
      }
      return { error: "An authentication error occurred. Please try again." };
    }
    // Re-throw to let Next.js handle redirects if any
    throw error;
  }
}

export async function logoutAction() {
  await signOut({ redirectTo: "/" });
}
