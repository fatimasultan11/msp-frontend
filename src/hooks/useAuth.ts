"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authApi, type LoginPayload, type RegisterPayload } from "@/lib/api/auth-api";
import { useAuthStore } from "@/lib/stores/authStore";

export function useLogin() {
  const router = useRouter();
  const setUser = useAuthStore((s) => s.setUser);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const mutate = async (payload: LoginPayload) => {
    setIsPending(true);
    setError(null);
    try {
      const user = await authApi.login(payload);
      setUser(user);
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
  const setUser = useAuthStore((s) => s.setUser);
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const mutate = async (payload: RegisterPayload) => {
    setIsPending(true);
    setError(null);
    try {
      const user = await authApi.register(payload);
      setUser(user);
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
  const logoutStore = useAuthStore((s) => s.logout);
  return () => {
    authApi.logout();
    logoutStore();
    if (typeof window !== "undefined") window.dispatchEvent(new CustomEvent("auth:logout"));
    router.push("/");
  };
}
