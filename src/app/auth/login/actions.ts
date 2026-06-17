"use server";

import { signIn } from "@/auth";
import { AuthError } from "next-auth";

export async function logInUser(formData: FormData) {
  try {
    //  get user form Data
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const role = formData.get("role") as string | null;
    const groupRole = formData.get("groupRole") as string | null;
    const studentId = formData.get("studentId") as string | null;

    // handle error inputs from users
    if (!email || !password) {
      return {
        success: false,
        error: "Please fill in all fields",
      };
    }

    //  check user
    await signIn("credentials", {
      email: email.toLowerCase(),
      password: password,
      role: role || "",
      groupRole: groupRole || "",
      studentId: studentId || "",
      redirect: false,
    });
    return { success: true };
  } catch (error) {
    if (error instanceof AuthError) {
      if (error instanceof AuthError) {
        // Catch the custom errors thrown in your authorize function
        if (error.cause?.err instanceof Error) {
          return { success: false, error: error.cause.err.message };
        }
        switch (error.type) {
          case "CredentialsSignin":
            return { success: false, error: "Invalid email or password." };
          default:
            return {
              success: false,
              error: "Something went wrong during login.",
            };
        }
      }
      throw error;
    }
  }
}
