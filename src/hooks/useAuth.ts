"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authApi, type LoginPayload, type RegisterPayload } from "@/lib/api/auth-api";

export function useLogin() {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const mutate = async (payload: LoginPayload) => {
    setIsPending(true);
    setError(null);
    try {
      await authApi.login(payload);
      if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("auth:login"));
      router.push("/");
    } catch (e) {
      setError(e instanceof Error ? e : new Error("Login failed"));
    } finally {
      setIsPending(false);
    }
  };

  return { mutate, isPending, error, isError: !!error };
}

export function useRegister() {
  const router = useRouter();
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const mutate = async (payload: RegisterPayload) => {
    setIsPending(true);
    setError(null);
    try {
      await authApi.register(payload);
      if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("auth:login"));
      router.push("/");
    } catch (e) {
      setError(e instanceof Error ? e : new Error("Registration failed"));
    } finally {
      setIsPending(false);
    }
  };

  return { mutate, isPending, error, isError: !!error };
}

export function useLogout() {
  const router = useRouter();
  return () => {
    authApi.logout();
    if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("auth:logout"));
    router.push("/");
  };
}
