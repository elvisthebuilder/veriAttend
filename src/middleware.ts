// import NextAuth from "next-auth";
// import { authConfig } from "./auth.config";

import NextAuth from "next-auth";
import { authConfig } from "./auth.config";

// const { auth } = NextAuth(authConfig);

// export default auth((req) => {
//   const isLoggedIn = !!req.auth;
//   const isOnDashboard = req.nextUrl.pathname.startsWith("/dashboard");
//   const isOnOnboardingPage = req.nextUrl.pathname.startsWith("/onboarding");

//   const hasDoneOnboarding = req.auth?.user?.hasCompletedOnboarding === true;

//   if (isOnDashboard && !isLoggedIn) {
//     // Redirect unathenticated user back to signup page
//     return Response.redirect(new URL("/auth/signup", req.nextUrl));
//   }

//   // Redirect authenticated users to question page if users haven't answered the questionss
//   if (isOnDashboard && isLoggedIn && !hasDoneOnboarding) {
//     return Response.redirect(new URL("/onboarding", req.nextUrl));
//   }

//   // Prevent users from going backward to the questions page
//   if (
//     isOnOnboardingPage &&
//     isLoggedIn &&
//     req.auth?.user?.hasCompletedOnboarding
//   ) {
//     return Response.redirect(new URL("/dashboard", req.nextUrl));
//   }
// });

// // Paths matching these rules will pass through the authentication filter above
// export const config = {
//   matcher: ["/dashboard/:path*", "/attendance/:path*"],
// };

// import { auth } from "@/auth";
const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const user = req.auth?.user;

  // Extract the current page path the user is trying to load
  const { pathname } = req.nextUrl;

  const isOnDashboard = pathname.startsWith("/dashboard");
  const isOnOnboarding = pathname.startsWith("/onboarding");
  const isOnAuthPages =
    pathname.startsWith("/auth/login") || pathname.startsWith("/auth/signup");

  // RULE 1: If user is trying to access the dashboard but IS NOT authenticated
  // Send them straight back to the signup route
  if (isOnDashboard && !isLoggedIn) {
    return Response.redirect(new URL("/auth/signup", req.nextUrl));
  }

  // RULE 2: If user is authenticated, on the dashboard, but HAS NOT completed onboarding
  // Safely redirect them to the onboarding quiz wizard to finish configuring their profile
  if (isOnDashboard && isLoggedIn && !user?.hasCompletedOnboarding) {
    return Response.redirect(new URL("/auth/onboarding", req.nextUrl));
  }

  // RULE 3: Optimization Guard (Going backwards)
  // If they are logged in and HAVE already completed onboarding, don't let them
  // visit the signup, login, or onboarding page again—bounce them forward to the dashboard
  // if (
  //   (isOnAuthPages || isOnOnboarding) &&
  //   isLoggedIn &&
  //   user?.hasCompletedOnboarding
  // ) {
  //   return Response.redirect(new URL("/dashboard", req.nextUrl));
  // }

  // Allow the request to pass through naturally if none of the rules match
  return undefined;
});

// Matcher configuration: Protects dashboard, onboarding, and auth pages
export const config = {
  matcher: [
    "/dashboard/:path*",
    "/onboarding/:path*",
    "/auth/login",
    "/auth/signup",
  ],
};
