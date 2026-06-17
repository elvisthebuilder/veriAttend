"use client";

import React, { useState, useTransition } from "react";
import {
  Mail,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
  GraduationCap,
} from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { logInUser } from "@/app/auth/login/actions";
import Image from "next/image";
import Link from "next/link";

export default function LoginForm() {
  const [isPending, startTransition] = useTransition();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  // locate users role and group role
  const searchParams = useSearchParams();
  const urlRole = searchParams.get("role");
  const urlGroupRole = searchParams.get("groupRole");

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  //   e.preventDefault();
  //   setError(null);

  //   // Credentials validations
  //   if (!email || !password) {
  //     setError("Please enter both your email and password.");
  //     return;
  //   }

  //   // Target the actual native HTML elements inside the form wrapper
  //   const htmlForm = e.currentTarget;
  //   const nativeElements = new FormData(htmlForm);
  //   const extractedStudentId = nativeElements.get("studentId") as string | null;

  //   // Build the final payload cleanly
  //   const formData = new FormData();
  //   formData.append("email", email);
  //   formData.append("password", password);

  //   // Forward search parameter state definitions to your backend logic
  //   if (urlRole) formData.append("role", urlRole);
  //   if (urlGroupRole) formData.append("groupRole", urlGroupRole);
  //   if (extractedStudentId) formData.append("studentId", extractedStudentId);

  //   startTransition(async () => {
  //     try {
  //       console.log(
  //         "Connecting frontend UI details to your custom logic layer...",
  //         {
  //           email,
  //           password,
  //           role: urlRole,
  //           groupRole: urlGroupRole,
  //           studentId: extractedStudentId,
  //         },
  //       );

  //       const result = await logInUser(formData);

  //       if (result && !result.success) {
  //         setError(result.error || "Login failed.");
  //         return;
  //       }

  //       const sessionRes = await fetch("/api/auth/session");
  //       const session = await sessionRes.json();

  //       const userRole = session?.user?.role;
  //       // const userGroupRole = session?.user?.GroupRole;
  //       const hasCompletedOnboarding = session?.user?.hasCompletedOnboarding;

  //       if (!userRole) {
  //         setError("No user session found.");
  //         return;
  //       }

  //       if (userRole === "ADMIN") {
  //         router.push("/dashboard/admin");
  //       } else if (userRole === "LECTURER") {
  //         // If a lecturer has not completed their onboarding questions yet send them to the question route
  //         if (!hasCompletedOnboarding) {
  //           router.push("/onboarding/questions");
  //         } else {
  //           router.push("/dashboard/lecturer");
  //         }
  //       } else {
  //         router.push("/dashboard/student");
  //       }
  //       router.refresh();
  //     } catch (error) {
  //       setError("An unexpected connection error occurred.");
  //       console.error("Login submission layout failure:", error);
  //     }
  //   });
  // };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError("Please enter both your email and password.");
      return;
    }

    const htmlForm = e.currentTarget;
    const nativeElements = new FormData(htmlForm);

    const extractedStudentId = nativeElements.get("studentId") as string | null;

    const formData = new FormData();
    formData.append("email", email);
    formData.append("password", password);

    if (urlRole) formData.append("role", urlRole);
    if (urlGroupRole) formData.append("groupRole", urlGroupRole);
    if (extractedStudentId) formData.append("studentId", extractedStudentId);

    startTransition(async () => {
      try {
        const result = await logInUser(formData);

        // Login failed
        if (!result?.success) {
          setError(result?.error || "Invalid email or password.");
          console.log(error);
          return;
        }

        // const sessionRes = await fetch("/api/auth/session");

        // if (!sessionRes.ok) {
        //   setError("Unable to retrieve session.");
        //   return;
        // }

        // const session = await sessionRes.json();

        // const user = session?.user;

        // if (!user) {
        //   setError("No authenticated session found.");
        //   return;
        // }

        // const role = user.role;
        // const hasCompletedOnboarding = user.hasCompletedOnboarding;

        // =======================================
        // USER HASN'T FINISHED ONBOARDING
        // =======================================

        // if (!hasCompletedOnboarding) {
        //   router.replace("/onboarding/questions");
        //   return;
        // }

        // =======================================
        // SEND TO CORRECT DASHBOARD
        // =======================================

        // switch (role) {
        //   case "ADMIN":
        //     router.replace("/dashboard/admin");
        //     break;

        //   case "LECTURER":
        //     router.replace("/dashboard/lecturer");
        //     break;

        //   case "STUDENT":
        //     router.replace("/dashboard/student");
        //     break;

        //   default:
        //     setError("Unable to determine account type.");
        //     return;
        // }

        // router.refresh();
        // setError("Unable to determine account type.");
        window.location.href = "/dashboard";
      } catch (error) {
        console.error(error);
        console.log(error);
        setError("An unexpected connection error occurred.");
      }
    });
  };

  // Shared classes to keep styling perfectly synced across all form inputs
  const inputContainerStyles = "relative flex items-center group";
  const iconStyles =
    "absolute left-3.5 text-muted-foreground group-focus-within:text-primary transition-colors w-4 h-4";
  const inputStyles =
    "w-full pl-11 pr-11 py-3 rounded-xl border border-border/80 bg-card text-sm focus:outline-hidden focus:ring-2 focus:ring-primary/20 focus:border-primary disabled:opacity-50 transition-all";

  return (
    <div className="w-full max-w-md p-8 bg-card border border-border/50 rounded-2xl shadow-xl shadow-foreground/[0.02]">
      <div className="flex flex-col items-center text-center mb-8">
        <div className="relative w-14 h-14 mb-4 animate-fade-in select-none">
          <Image
            src="/images/logo.png"
            alt="System Workspace Logo"
            priority
            fill
            className="object-contain"
          />
        </div>
        <h1 className="text-xl font-semibold tracking-tight">Welcome Back</h1>
        <p className="text-xs text-muted-foreground mt-1.5">
          Enter your credentials to access your system workspace
        </p>
      </div>
      {error && (
        <div className="p-3.5 mb-5 bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium rounded-xl animate-fade-in">
          {error}
        </div>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label
            htmlFor="email"
            className="text-xs font-medium text-foreground/80"
          >
            Email Address
          </label>
          <div className={inputContainerStyles}>
            <Mail className={iconStyles} />
            <input
              id="email"
              type="email"
              name="email"
              placeholder={`${urlRole === "student" ? "email@gmail.com" : "name@institution.edu"}`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isPending}
              className={inputStyles}
              required
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <div className="flex justify-between items-center">
            <label
              htmlFor="password"
              className="text-xs font-medium text-foreground/80"
            >
              Password
            </label>
            <a
              href="/auth/forgot-password"
              className="text-xs font-medium text-primary hover:underline focus:outline-hidden"
            >
              Forgot password?
            </a>
          </div>
          <div className={inputContainerStyles}>
            <Lock className={iconStyles} />
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isPending}
              className={inputStyles}
              required
            />
            {/* Toggle Visibility Control Button */}
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              disabled={isPending}
              className="absolute right-3.5 text-muted-foreground hover:text-foreground transition-colors focus:outline-hidden"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {urlRole === "student" && (
          <div className="space-y-5 pt-2 border-t border-border/40 mt-6 animate-fade-in">
            <div className="space-y-1.5">
              <label
                htmlFor="studentId"
                className="text-xs font-medium text-foreground/80"
              >
                Enter Your Student Index Number
              </label>
              <div className="relative">
                <GraduationCap
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground/60"
                  size={16}
                />
                <input
                  id="studentId"
                  name="studentId"
                  type="text"
                  required
                  disabled={isPending}
                  placeholder="STU-2026-XXXX"
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-border/80 bg-card focus:outline-hidden focus:ring-2 focus:ring-primary/20 focus:border-primary disabled:opacity-50 text-sm transition-all"
                />
              </div>
            </div>
          </div>
        )}
        <button
          type="submit"
          disabled={isPending}
          className="w-full flex items-center justify-center gap-2 mt-2 py-3 bg-primary text-primary-foreground font-medium text-sm rounded-xl hover:opacity-95 focus:outline-hidden focus:ring-2 focus:ring-primary/20 disabled:opacity-50 transition-all cursor-pointer"
        >
          {isPending ? (
            <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
          ) : (
            <>
              Sign In to Workspace
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>

      {urlRole === "student" && (
        <div className="mt-6 text-center text-xs text-muted-foreground">
          Don&apos;t have an account?{" "}
          <a
            href={`/auth/signup?role=${urlRole}&groupRole=${urlGroupRole || ""}`}
            className="font-semibold text-primary hover:underline focus:outline-hidden"
          >
            Create an account
          </a>
        </div>
      )}

      {urlRole === "lecturer" && (
        <div className="text-center mt-4">
          <Link
            href={`/auth/recreate-password?role=${urlRole}&groupRole=${urlGroupRole || ""}`}
            className="text-xs text-muted-foreground hover:text-primary transition-colors underline underline-offset-4"
          >
            First-time lecturer? Initialize or recreate your password here
          </Link>
        </div>
      )}
    </div>
  );
}
