"use client";

import { signOut } from "next-auth/react";
import { LogOut } from "lucide-react";
import { useOnboardingStore } from "@/store/useOnboardingStore";

export default function LogoutButton() {
  const resetOnboarding = useOnboardingStore((state) => state.resetState);

  const handleLogout = async () => {
    console.log(
      "🧹 Flushing local cache data fields to prevent cross-profile contamination.",
    );
    resetOnboarding();
    await signOut({ callbackUrl: "/onboarding" });
  };

  return (
    <button
      onClick={handleLogout}
      className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors border border-red-200"
    >
      <LogOut size={16} />
      Switch Accounts / Log Out
    </button>
  );
}
