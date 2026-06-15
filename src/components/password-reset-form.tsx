"use client";

import React, { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  Lock,
  Eye,
  EyeOff,
  KeyRound,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import { updateLecturerPassword } from "../app/auth/recreate-password/actions";

export default function PasswordResetForm() {
  const [isPending, startTransition] = useTransition();
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    // Frontend validation locks
    if (password.length < 8) {
      setErrorMsg("Your new password must be at least 8 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMsg("Passwords do not match. Please verify your entries.");
      return;
    }

    startTransition(async () => {
      const result = await updateLecturerPassword(password);

      if (result.success) {
        // This tells Next.js to flush cached session claims before forwarding
        router.push("/onboarding");
        router.refresh();
      } else {
        setErrorMsg(result.error || "An error occurred.");
      }
    });
  };

  const inputStyles =
    "w-full pl-11 pr-11 py-3 rounded-xl border border-border/80 bg-card text-sm focus:outline-hidden focus:ring-2 focus:ring-primary/20 focus:border-primary disabled:opacity-50 transition-all";

  return (
    <div className="w-full max-w-md p-8 bg-card border border-border/50 rounded-2xl shadow-xl">
      <div className="flex flex-col items-center text-center mb-6">
        <div className="p-3 bg-primary/10 text-primary rounded-xl mb-4">
          <KeyRound className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-semibold tracking-tight">
          Secure Your Account
        </h1>
        <p className="text-xs text-muted-foreground mt-1.5 max-w-xs">
          This is your first login. Please choose a personalized, strong
          password to configure your profile.
        </p>
      </div>

      {errorMsg && (
        <div className="p-3.5 mb-5 bg-destructive/10 border border-destructive/20 text-destructive text-xs font-medium rounded-xl flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-foreground/80">
            New Password
          </label>
          <div className="relative flex items-center group">
            <Lock className="absolute left-3.5 text-muted-foreground group-focus-within:text-primary w-4 h-4 transition-colors" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Min. 8 characters"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              disabled={isPending}
              className={inputStyles}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 text-muted-foreground hover:text-foreground"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-medium text-foreground/80">
            Confirm New Password
          </label>
          <div className="relative flex items-center group">
            <Lock className="absolute left-3.5 text-muted-foreground group-focus-within:text-primary w-4 h-4 transition-colors" />
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Repeat your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              disabled={isPending}
              className={inputStyles}
              required
            />
          </div>
        </div>
        <div className="space-y-2 pt-1 text-xs">
          <div
            className={`flex items-center gap-2 ${password.length >= 8 ? "text-emerald-600" : "text-muted-foreground/70"}`}
          >
            <CheckCircle2
              size={14}
              className={
                password.length >= 8
                  ? "fill-emerald-100 dark:fill-emerald-950/30"
                  : ""
              }
            />
            At least 8 characters long
          </div>
          <div
            className={`flex items-center gap-2 ${password && password === confirmPassword ? "text-emerald-600" : "text-muted-foreground/70"}`}
          >
            <CheckCircle2
              size={14}
              className={
                password && password === confirmPassword
                  ? "fill-emerald-100 dark:fill-emerald-950/30"
                  : ""
              }
            />
            Passwords match completely
          </div>
        </div>
        <button
          type="submit"
          disabled={
            isPending || password.length < 8 || password !== confirmPassword
          }
          className="w-full flex items-center justify-center gap-2 mt-4 py-3 bg-primary text-primary-foreground font-medium text-sm rounded-xl hover:opacity-95 focus:outline-hidden disabled:opacity-50 transition-all cursor-pointer"
        >
          {isPending ? (
            <div className="w-5 h-5 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
          ) : (
            "Complete Configuration"
          )}
        </button>
      </form>
    </div>
  );
}
