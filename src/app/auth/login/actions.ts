"use server";

import { signIn } from "@/auth";
import { AuthError } from "next-auth";

export async function logInUser(formData: FormData) {
  try {
    //  get user form Data
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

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
      redirectTo: "/dashboard/",
    });
    return { success: true };
  } catch (error) {
    if (error instanceof AuthError) {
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
