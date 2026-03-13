"use client";

import { useState } from "react";
import Link from "next/link";
import { useLogin } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mfaCode, setMfaCode] = useState("");
  const [requireMfa, setRequireMfa] = useState(true);
  const [riskMode, setRiskMode] = useState<"low" | "medium" | "high">("low");
  const [deviceTrusted, setDeviceTrusted] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);
  const [failedAttempts, setFailedAttempts] = useState(0);
  const login = useLogin();
  const isLocked = failedAttempts >= 5;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    if (isLocked) {
      setLocalError("Account is temporarily locked after 5 failed attempts (mock).");
      return;
    }
    if (riskMode === "high") {
      setFailedAttempts((prev) => prev + 1);
      setLocalError("Sign-in blocked by risk policy in preview mode. Switch risk mode to continue.");
      return;
    }
    if (requireMfa && mfaCode.trim().length !== 6) {
      setFailedAttempts((prev) => prev + 1);
      setLocalError("Enter a valid 6-digit verification code.");
      return;
    }
    login.mutate({ email, password });
    setFailedAttempts(0);
  };

  return (
    <div className="w-full max-w-md">
      <div className="rounded-xl border border-border bg-card p-8 shadow-lg">
        <h1 className="text-2xl font-semibold text-foreground">Login</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Sign in to your Madinah Spaces account
        </p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="email" className="mb-1 block text-sm font-medium text-foreground">
              Email
            </label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
              className="w-full"
            />
          </div>
          <div>
            <label htmlFor="password" className="mb-1 block text-sm font-medium text-foreground">
              Password
            </label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              autoComplete="current-password"
              className="w-full"
            />
          </div>
          <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
            <p className="text-xs font-medium text-gray-700">Sign-in Security (Mock)</p>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              <label className="space-y-1 text-xs text-gray-600">
                <span>Risk Mode</span>
                <select
                  value={riskMode}
                  onChange={(e) => setRiskMode(e.target.value as typeof riskMode)}
                  className="h-9 w-full rounded-md border border-gray-200 px-2 text-sm text-gray-900"
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High (Block)</option>
                </select>
              </label>
              <label className="flex items-end gap-2 text-xs text-gray-700">
                <input
                  type="checkbox"
                  checked={requireMfa}
                  onChange={(e) => setRequireMfa(e.target.checked)}
                  className="size-4"
                />
                Require 2FA code
              </label>
            </div>
            {requireMfa ? (
              <div className="mt-2">
                <label htmlFor="mfaCode" className="mb-1 block text-xs font-medium text-gray-700">
                  Verification code
                </label>
                <Input
                  id="mfaCode"
                  inputMode="numeric"
                  maxLength={6}
                  placeholder="123456"
                  value={mfaCode}
                  onChange={(e) => setMfaCode(e.target.value)}
                />
              </div>
            ) : null}
            <label className="mt-2 flex items-center gap-2 text-xs text-gray-700">
              <input
                type="checkbox"
                checked={deviceTrusted}
                onChange={(e) => setDeviceTrusted(e.target.checked)}
                className="size-4"
              />
              Trust this device for 30 days
            </label>
            <p className="mt-1 text-[11px] text-gray-500">
              Device trust: {deviceTrusted ? "enabled" : "disabled"}.
            </p>
          </div>
          {localError ? <p className="text-sm text-destructive">{localError}</p> : null}
          <p className="text-xs text-gray-500">Failed attempts: {failedAttempts}/5</p>
          {login.isError && (
            <p className="text-sm text-destructive">
              {login.error instanceof Error ? login.error.message : "Login failed"}
            </p>
          )}
          <Button
            type="submit"
            disabled={login.isPending}
            className="w-full bg-[var(--madinah-green)] hover:opacity-90"
            size="lg"
          >
            {login.isPending ? "Signing in…" : "Sign in"}
          </Button>
          <div className="grid grid-cols-2 gap-2">
            <Button type="button" variant="outline" className="w-full">
              Continue with Google
            </Button>
            <Button type="button" variant="outline" className="w-full">
              Continue with Apple
            </Button>
          </div>
        </form>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Don&apos;t have an account?{" "}
          <Link href="/auth/register" className="font-medium text-[var(--madinah-green)] hover:underline">
            Create Account
          </Link>
        </p>
      </div>
    </div>
  );
}
