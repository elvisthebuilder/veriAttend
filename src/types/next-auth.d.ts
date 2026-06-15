import NextAuth, { DefaultSession } from "next-auth";
import { JWT } from "next-auth/jwt";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      role: string;
      groupRole?: string | null;
      studentId?: string | null;
      academicGroupId?: string | null;
      hasCompletedOnboarding: boolean;
      isPasswordSetupComplete: boolean;
    } & DefaultSession["user"];
  }

  interface User {
    id: string;
    role: string;
    groupRole?: string | null;
    studentId?: string | null;
    academicGroupId?: string | null;
    hasCompletedOnboarding: boolean;
    isPasswordSetupComplete: boolean;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    role: string;
    groupRole?: string | null;
    studentId?: string | null;
    academicGroupId?: string | null;
    hasCompletedOnboarding: boolean;
    isPasswordSetupComplete: boolean;
  }
}
