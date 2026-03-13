"use client";

import { useState } from "react";
import Link from "next/link";
import { useRegister } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [phone, setPhone] = useState("");
  const [acceptTerms, setAcceptTerms] = useState(false);
  const [identityMethod, setIdentityMethod] = useState<"passport_ocr" | "manual">("passport_ocr");
  const [localError, setLocalError] = useState<string | null>(null);
  const register = useRegister();

  const passwordStrength =
    password.length >= 12 ? "strong" : password.length >= 8 ? "medium" : "weak";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLocalError(null);
    if (!acceptTerms) {
      setLocalError("You must accept terms and privacy policy to continue.");
      return;
    }
    register.mutate({
      email,
      password,
      firstName,
      lastName,
      phone: phone || undefined,
    });
  };

  return (
    <div className="w-full max-w-md">
      <div className="rounded-xl border border-border bg-card p-8 shadow-lg">
        <h1 className="text-2xl font-semibold text-foreground">Create Account</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Join Madinah Spaces to plan your pilgrimage
        </p>
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="firstName" className="mb-1 block text-sm font-medium text-foreground">
                First name
              </label>
              <Input
                id="firstName"
                placeholder="First name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                required
                autoComplete="given-name"
              />
            </div>
            <div>
              <label htmlFor="lastName" className="mb-1 block text-sm font-medium text-foreground">
                Last name
              </label>
              <Input
                id="lastName"
                placeholder="Last name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
                required
                autoComplete="family-name"
              />
            </div>
          </div>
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
              autoComplete="new-password"
              minLength={8}
            />
            <p className="mt-1 text-xs text-gray-500">
              Strength: <span className="font-medium capitalize">{passwordStrength}</span>
            </p>
          </div>
          <div>
            <label htmlFor="phone" className="mb-1 block text-sm font-medium text-foreground">
              Phone <span className="text-muted-foreground">(optional)</span>
            </label>
            <Input
              id="phone"
              type="tel"
              placeholder="+966 5xxxxxxxx"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              autoComplete="tel"
            />
          </div>
          <div className="rounded-lg border border-gray-200 bg-gray-50 p-3">
            <p className="text-xs font-medium text-gray-700">Onboarding Method (Mock)</p>
            <div className="mt-2 flex gap-2">
              <button
                type="button"
                className={`rounded-md border px-3 py-1.5 text-xs ${identityMethod === "passport_ocr" ? "border-[#1e5631] bg-[#1e5631]/10 text-[#1e5631]" : "border-gray-200 text-gray-700"}`}
                onClick={() => setIdentityMethod("passport_ocr")}
              >
                Passport OCR
              </button>
              <button
                type="button"
                className={`rounded-md border px-3 py-1.5 text-xs ${identityMethod === "manual" ? "border-[#1e5631] bg-[#1e5631]/10 text-[#1e5631]" : "border-gray-200 text-gray-700"}`}
                onClick={() => setIdentityMethod("manual")}
              >
                Manual Entry
              </button>
            </div>
            <p className="mt-2 text-[11px] text-gray-500">
              Selected flow: {identityMethod === "passport_ocr" ? "OCR-assisted onboarding" : "Manual onboarding"}.
            </p>
          </div>
          <label className="flex items-start gap-2 text-xs text-gray-700">
            <input
              type="checkbox"
              checked={acceptTerms}
              onChange={(e) => setAcceptTerms(e.target.checked)}
              className="mt-0.5 size-4"
            />
            <span>I agree to Terms of Service and Privacy Policy.</span>
          </label>
          {localError ? <p className="text-sm text-destructive">{localError}</p> : null}
          {register.isError && (
            <p className="text-sm text-destructive">
              {register.error instanceof Error ? register.error.message : "Registration failed"}
            </p>
          )}
          <Button
            type="submit"
            disabled={register.isPending}
            className="w-full bg-[var(--madinah-green)] hover:opacity-90"
            size="lg"
          >
            {register.isPending ? "Creating account…" : "Create Account"}
          </Button>
          <div className="grid grid-cols-2 gap-2">
            <Button type="button" variant="outline" className="w-full">
              Sign up with Google
            </Button>
            <Button type="button" variant="outline" className="w-full">
              Sign up with Apple
            </Button>
          </div>
        </form>
        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <Link href="/auth/login" className="font-medium text-[var(--madinah-green)] hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
