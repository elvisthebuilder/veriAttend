import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  session: { strategy: "jwt" },
  pages: {
    signIn: "/auth/signup",
  },
  providers: [],

  callbacks: {
    async jwt({ token, user }) {
      // The first time a user logs in, the 'user' object from authorize() is available
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.groupRole = user.groupRole;
        token.studentId = user.studentId;
        token.academicGroupId = user.academicGroupId;
        token.hasCompletedOnboarding = user.hasCompletedOnboarding;
        token.isPasswordSetupComplete = user.isPasswordSetupComplete;
      }

      return token;
    },

    async session({ session, token }) {
      // Expose the database properties to your client and server components safely
      if (session.user) {
        session.user.id = token.id as string;
        session.user.role = token.role as string;
        session.user.groupRole = token.groupRole as string | null;
        session.user.academicGroupId = token.academicGroupId as string | null;
        session.user.hasCompletedOnboarding =
          token.hasCompletedOnboarding as boolean;
        session.user.isPasswordSetupComplete =
          token.isPasswordSetupComplete as boolean;
      }
      return session;
    },
  },
} satisfies NextAuthConfig;
