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
        role: { label: "Role", type: "role" },
        groupRole: { label: "Group Role", type: "groupRole" },
        studentId: { label: "Student ID", type: "studentId" },
      },
      async authorize(credentials) {
        const email = credentials.email as string;
        const password = credentials.password as string;
        const selectedRole = credentials.role as string;
        const studentId = credentials.studentId as string;
        const selectedGroupRole = credentials.groupRole as string;

        const user = await prisma.user.findUnique({
          where: { email: email.toLowerCase() },
        });

        if (!user) {
          throw new Error("User not found");
        }

        const validPassword = await bcryptjs.compare(password, user.password);

        if (!validPassword) {
          throw new Error("Invalid password");
        }

        // Role validation
        // if (
        //   selectedRole.toUpperCase() &&
        //   user.role.toUpperCase() !== selectedRole.toUpperCase()
        // ) {
        //   throw new Error(`This account belongs to ${user.role}`);
        // }

        // Student group role validation
        if (
          user.role.toUpperCase() === "STUDENT" &&
          selectedGroupRole &&
          user.groupRole?.toUpperCase() !== selectedGroupRole.toUpperCase()
        ) {
          throw new Error(
            `This account belongs to a different student group role`,
          );
        }

        //  Student ID validation
        if (
          user.role.toUpperCase() === "STUDENT" &&
          studentId &&
          studentId.trim() !== ""
        ) {
          if (!user.studentId || user.studentId !== studentId) {
            throw new Error(
              `This student ID is not associated with this account`,
            );
          }
        }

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

      const { trigger } = params;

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
