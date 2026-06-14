"use server";

import bcryptjs from "bcryptjs";
import { signIn } from "@/auth"; // Path to your main auth.ts file
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

export async function signUpUser(formData: FormData) {
  // target destination url
  let redirectToQuestionBoard = false;

  try {
    // FormData
    const firstName = formData.get("firstName") as string;
    const lastName = formData.get("lastName") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const confirmPassword = formData.get("confirmPassword") as string;

    // Explicitly shows role and groupRoles
    const role = (formData.get("role") as string) || "USER";
    const groupRole = (formData.get("groupRole") as string) || "STUDENT";

    const studentId = formData.get("studentId") as string | null;
    const academicGroupId = formData.get("academicGroup") as string | null;

    // Handle error input mistakes from users
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      return {
        success: false,
        error: "All required layout fields must be completed.",
      };
    }

    if (password !== confirmPassword) {
      return { success: false, error: "Passwords do not match." };
    }

    // const fullName = `${firstName.trim()} ${lastName.trim()}`;

    // Check existing user
    const userExists = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (userExists) {
      return {
        success: false,
        error: "This email address is already registered.",
      };
    }

    // To hash the password safely using the edge-safe runtime package
    const hashedPassword = await bcryptjs.hash(password, 10);

    // To help build up a dynamic payload based on user roles
    const userDataPayload: any = {
      firstName: firstName,
      lastName: lastName,
      email: email.toLowerCase(),
      password: hashedPassword,
      role: role.toUpperCase(),
    };

    // If the registering user is a student, we map their structural relational keys
    if (role.toLowerCase() === "student") {
      if (!studentId || !academicGroupId) {
        return {
          success: false,
          error: "Student profiles require ID and Academic Group mapping.",
        };
      }
      userDataPayload.groupRole = groupRole.toUpperCase();
      userDataPayload.studentId = studentId;
      userDataPayload.academicGroupId = academicGroupId;
    }

    // To save the fully compiled profile to PostgreSQL through prisma
    await prisma.user.create({
      data: userDataPayload,
    });

    await signIn("credentials", {
      email: email.toLowerCase(),
      password: password,
      redirect: false,
    });

    redirectToQuestionBoard = true;
  } catch (error) {
    console.error("Critical registration error hook:", error);
    return {
      success: false,
      error: "An unexpected database exception occurred.",
    };
  }

  if (redirectToQuestionBoard) {
    redirect("/onboarding/questions");
  }
}
