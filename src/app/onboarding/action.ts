"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function submitOnboardingAnswers(answers: Record<string, any>) {
  try {
    // verify to check if user has a valid active session token
    const session = await auth();
    if (!session?.user?.id) {
      return { success: false, error: "Unauthorized. Please log in again." };
    }

    const userId = session.user.id;

    // save the answers object  into the Prisma Json field
    // and change the completed status flag to true
    await prisma.user.update({
      where: { id: userId },
      data: {
        onboardingAnswers: answers,
        hasCompletedOnboarding: true,
        isPasswordSetupComplete: true,
      },
    });

    return { success: true };
  } catch (error) {
    console.error("Onboarding submission database error:", error);
    return {
      success: false,
      error: "Failed to save your onboarding workspace configuration.",
    };
  }
}
