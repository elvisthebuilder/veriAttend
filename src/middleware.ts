import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const isOnDashboard = req.nextUrl.pathname.startsWith("/dashboard");
  const isOnOnboardingPage = req.nextUrl.pathname.startsWith(
    "/onboarding/questions",
  );

  if (isOnDashboard && !isLoggedIn) {
    // Redirect unathenticated user back to signup page
    return Response.redirect(new URL("/auth/signup", req.nextUrl));
  }

  // Redirect authenticated users to question page if users haven't answered the questionss
  if (isOnDashboard && isLoggedIn && !req.auth?.user?.hasCompletedOnboarding) {
    return Response.redirect(new URL("/onboarding/questions", req.nextUrl));
  }

  // Prevent users from going backward to the questions page
  if (
    isOnOnboardingPage &&
    isLoggedIn &&
    req.auth?.user?.hasCompletedOnboarding
  ) {
    return Response.redirect(new URL("/dashboard", req.nextUrl));
  }
});

// Paths matching these rules will pass through the authentication filter above
export const config = {
  matcher: ["/dashboard/:path*", "/attendance/:path*"],
};
