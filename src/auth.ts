import NextAuth from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import bcryptjs from "bcryptjs";
import { authConfig } from "./auth.config";
import { prisma } from "@/lib/prisma";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  adapter: PrismaAdapter(prisma),
  providers: [
    Google({
      clientId: process.env.AUTH_GOOGLE_ID,
      clientSecret: process.env.AUTH_GOOGLE_SECRET,
    }),
    Credentials({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) return null;

        const user = await prisma.user.findUnique({
          where: { email: (credentials.email as string).toLowerCase() },
        });

        if (!user || !user.password) return null;

        // verify password match
        const isValid = await bcryptjs.compare(
          credentials.password as string,
          user.password,
        );
        if (!isValid) return null;

        // return all fields to populate the pipeline
        return {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          role: user.role,
          groupRole: user.groupRole || null,
          studentId: user.studentId || null,
          academicGroupId: user.academicGroupId || null,
          hasCompletedOnboarding: user.hasCompletedOnboarding,
          isPasswordSetupComplete: user.isPasswordSetupComplete,
        };
      },
    }),
  ],

  callbacks: {
    ...authConfig.callbacks,

    async jwt(params) {
      // First, let the standard configuration apply base token properties
      const token = await authConfig.callbacks.jwt(params);

      const { trigger, session } = params;

      // Second, if it's an update trigger, run the deep Prisma database validation pass
      if (trigger === "update" && token?.id) {
        const freshUser = await prisma.user.findUnique({
          where: { id: token.id as string },
        });

        if (freshUser) {
          console.log("Database aligned with token session map!");
          token.hasCompletedOnboarding = freshUser.hasCompletedOnboarding;
          token.isPasswordSetupComplete = freshUser.isPasswordSetupComplete;
        }
      }

      return token;
    },
  },
});
