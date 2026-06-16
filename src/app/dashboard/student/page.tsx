"use client";

import LogoutButton from "@/components/LogoutButton";
import { signOut, useSession } from "next-auth/react";

export default function StudentDashboard() {
  const { data: session } = useSession();

  const role = session?.user?.role;
  const groupRole = session?.user?.groupRole;
  const onboarding = session?.user?.hasCompletedOnboarding;

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-lg w-full rounded-2xl border p-8 space-y-6">
        <h1 className="text-3xl font-bold">Student Dashboard</h1>

        <div className="space-y-2">
          <p>
            <strong>Role:</strong> {role}
          </p>

          <p>
            <strong>Group Role:</strong> {groupRole}
          </p>

          <p>
            <strong>Onboarding Complete:</strong> {String(onboarding)}
          </p>
        </div>

        {groupRole === "MEMBER" && (
          <div className="rounded-lg border p-4">MEMBER ACCOUNT DETECTED</div>
        )}

        {groupRole === "MAIN_REP" && (
          <div className="rounded-lg border p-4">MAIN REP ACCOUNT DETECTED</div>
        )}

        {groupRole === "ASSISTANT_REP" && (
          <div className="rounded-lg border p-4">
            ASSISTANT REP ACCOUNT DETECTED
          </div>
        )}

        <LogoutButton />
      </div>
    </div>
  );
}
