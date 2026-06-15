"use server";

import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";

export async function updateLecturerPassword(password: string) {
  try {
    //Fetch current active session securely
    const session = await auth();
    if (!session?.user?.id || session.user.role !== "LECTURER") {
      return { success: false, error: "Unauthorized access." };
    }

    const userId = session.user.id;

    // Validate password safety requirements on the server
    if (password.length < 8) {
      return {
        success: false,
        error: "Password must be at least 8 characters long.",
      };
    }

    // Hash the brand new password
    const hashedPassword = await bcrypt.hash(password, 12);

    // Update the record and flip the lifecycle state flags
    await prisma.user.update({
      where: { id: userId },
      data: {
        password: hashedPassword,
        isPasswordSetupComplete: true,
      },
    });

    return { success: true };
  } catch (error) {
    console.error("Password recreation failure:", error);
    return {
      success: false,
      error: "Failed to update your security configurations.",
    };
  }
}
