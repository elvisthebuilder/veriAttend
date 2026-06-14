"use client";

import React, { useState, useTransition } from "react";
import {
  Mail,
  Lock,
  ArrowRight,
  Eye,
  EyeOff,
  ShieldCheck,
  GraduationCap,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import { logInUser } from "@/app/auth/login/actions";
import Image from "next/image";

export default function LoginForm() {
  const [isPending, startTransition] = useTransition();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // locate users role and group role
  const searchParams = useSearchParams();
  const urlRole = searchParams.get("role");
  const urlGroupRole = searchParams.get("groupRole");

  // Form states matching standard data requirements
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    // Credentials validations
    if (!email || !password) {
      setError("Please enter both your email and password.");
      return;
    }

    // 1. Target the actual native HTML elements inside the form wrapper
    const htmlForm = e.currentTarget;
    const nativeElements = new FormData(htmlForm);
    const extractedStudentId = nativeElements.get("studentId") as string | null;

    // 2. Build the final payload cleanly
    const formData = new FormData();
    formData.append("email", email);
    formData.append("password", password);

    // 3. Forward search parameter state definitions to your backend logic
    if (urlRole) formData.append("role", urlRole);
    if (urlGroupRole) formData.append("groupRole", urlGroupRole);
    if (extractedStudentId) formData.append("studentId", extractedStudentId);

    startTransition(async () => {
      try {
        console.log(
          "Connecting frontend UI details to your custom logic layer...",
          {
            email,
            password,
            role: urlRole,
            groupRole: urlGroupRole,
            studentId: extractedStudentId,
          },
        );

        const result = await logInUser(formData);

        if (result && !result.success) {
          setError(result.error || "Login failed.");
        }
      } catch (error) {
        setError("An unexpected connection error occurred.");
        console.error("Login submission layout failure:", error);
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
      {/* Header Branding Section */}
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

      {/* Structural Error Banner Display */}
      {error && (
        <div className="p-3.5 mb-5 bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium rounded-xl animate-fade-in">
          {error}
        </div>
      )}

      {/* Primary Credentials Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email Address Input Block */}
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
              placeholder="name@institution.edu"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              disabled={isPending}
              className={inputStyles}
              required
            />
          </div>
        </div>

        {/* Password Input Block */}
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

        {/* Action Submit Control Button */}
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

      {/* Bottom Layout Navigation Router Anchor */}
      <div className="mt-6 text-center text-xs text-muted-foreground">
        Don&apos;t have an account?{" "}
        <a
          href="/auth/signup"
          className="font-semibold text-primary hover:underline focus:outline-hidden"
        >
          Create an account
        </a>
      </div>
    </div>
  );
}
