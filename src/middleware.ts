import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const user = req.auth?.user as any;

  console.log("🚗 Middleware Checking User Properties:", {
    role: user?.role,
    hasCompletedOnboarding: user?.hasCompletedOnboarding,
  });

  const { pathname, search } = req.nextUrl;

  if (user && user.hasCompletedOnboarding && pathname === "/dashboard") {
    const role = user.role?.toLowerCase();

    console.log(`🔀 Appending missing role path context for: ${role}`);
    return Response.redirect(new URL(`/dashboard/${role}`, req.nextUrl));
  }

  const isTargetingDashboard =
    pathname.startsWith("/dashboard") ||
    pathname.startsWith("/dashboard/admin") ||
    pathname.startsWith("/dashboard/lecturer") ||
    pathname.startsWith("/dashboard/student");

  const isOnWelcomeIntroPage = pathname === "/onboarding";
  const isOnQuizPages =
    pathname.startsWith("/onboarding/questions") ||
    pathname.startsWith("/onboarding/complete");
  const isOnLoginPage = pathname.startsWith("/auth/login");
  const isOnPasswordRecreatePage = pathname.startsWith(
    "/auth/recreate-password",
  );

  // Rule - 1: Guest Guard (Unauthenticated Users)
  if (!isLoggedIn) {
    // If they aren't logged in, they are NOT allowed into dashboards, quiz pages, or password settings
    if (isTargetingDashboard || isOnQuizPages || isOnPasswordRecreatePage) {
      console.log("Guest intercepted. Redirecting to role selection gateway.");

      // Redirect them cleanly to your landing /onboarding layout selection frame
      const onboardingUrl = new URL("/onboarding", req.nextUrl);
      onboardingUrl.search = search;
      return Response.redirect(onboardingUrl);
    }

    // This allow guests to view the main "/onboarding" landing screen and standard paths
    return undefined;
  }
  // Rule - 2: Authenticated User Login Backtracking Guard
  if (isLoggedIn && isOnLoginPage) {
    return Response.redirect(
      new URL(getRoleDashboardPath(user?.role), req.nextUrl),
    );
  }

  if (
    isLoggedIn &&
    user?.role &&
    !user.hasCompletedOnboarding &&
    isOnWelcomeIntroPage
  ) {
    console.log(
      `Trapped back-navigation attempt. User is a logged-in ${user.role} mid-onboarding.`,
    );

    // Read their current URL parameters so they don't lose their active question step sequence
    const currentStep = search || "?step=1";
    return Response.redirect(
      new URL(`/onboarding/questions${currentStep}`, req.nextUrl),
    );
  }

  //Rule - 3: Onboarding Gatekeeper (Logged-In Users who are incomplete)
  if (user && !user.hasCompletedOnboarding) {
    // If they try to wander off to a dashboard before finishing their questions, send them back to the quiz
    if (!isOnWelcomeIntroPage && !isOnQuizPages) {
      return Response.redirect(new URL("/onboarding/questions", req.nextUrl));
    }
  }

  // Rule - 3: Onboarding Anti-Backtracking Guard
  // Once completely finished, lock them out of the entire /onboarding folder
  if (user && user.hasCompletedOnboarding && isOnQuizPages) {
    return Response.redirect(
      new URL(getRoleDashboardPath(user?.role), req.nextUrl),
    );
  }

  // Rule - 4

  return undefined;
});

function getRoleDashboardPath(role: string): string {
  switch (role) {
    case "ADMIN":
      return "/dashboard/admin";
    case "LECTURER":
      return "/dashboard/lecturer";
    default:
      return "/dashboard/student";
  }
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    "/((?!api|_next/static|_next/image|favicon.ico).*)",
  ],
};
