"use client";
import { CheckCircle2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useSession } from "next-auth/react";
import { useEffect, useState } from "react";

export default function CompleteScreen() {
  const router = useRouter();
  const [countdown, setCountdown] = useState(5);
  const { update } = useSession();

  useEffect(() => {
    let timer: NodeJS.Timeout;

    const syncSession = async () => {
      const updatedSession = await update({
        user: { hasCompletedOnboarding: true },
      });
      // console.log(
      //   "Updated session status:",
      //   updatedSession?.user?.hasCompletedOnboarding,
      // );
      // console.log("Updated session status:", updatedSession?.user?.role);
      // console.log("Updated session status:", updatedSession?.user?.groupRole);
      // console.log("Updated session:", updatedSession);
      // console.log("Onboarding:", updatedSession?.user?.hasCompletedOnboarding);

      timer = setTimeout(() => {
        const role = updatedSession?.user?.role?.toLowerCase();

        router.replace(role ? `/dashboard/${role}` : "/dashboard");
      }, 3000);
    };

    syncSession();
    return () => {
      if (timer) {
        clearInterval(timer);
      }
    };
  }, [update, router]);

  return (
    <div className="flex flex-col justify-center items-center animate-fade-in-stagger max-w-md mx-auto lg:max-w-none">
      <div className="w-16 h-16 rounded-full animate-icon-pop bg-primary/10 dark:bg-primary/15 text-primary flex items-center justify-center border border-primary/20 mb-2">
        <CheckCircle2 size={40} className="text-primary" />
      </div>
      <div className="flex flex-col gap-2 mb-5 lg:mb-6">
        <h2 className="text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl text-center">
          Thanks for your interaction!
        </h2>
      </div>
      <div className="mt-6 inline-flex items-center justify-center px-4 py-2 rounded-full bg-emerald-50 text-emerald-700 text-xs font-medium">
        Redirecting to your workspace panel in {countdown}s...
      </div>
    </div>
  );
}
