"use client";

import { useEffect } from "react";
import { QueryOnly } from "./QueryOnly";
import { useAuthStore } from "@/lib/stores/authStore";

export function Providers({ children }: { children: React.ReactNode }) {
  const hydrate = useAuthStore((s) => s.hydrate);

  useEffect(() => {
    hydrate();
  }, [hydrate]);

  useEffect(() => {
    const onLogout = () => useAuthStore.getState().logout();
    const onLogin = () => useAuthStore.getState().hydrate();
    window.addEventListener("auth:login", onLogin);
    window.addEventListener("auth:logout", onLogout);
    return () => {
      window.removeEventListener("auth:login", onLogin);
      window.removeEventListener("auth:logout", onLogout);
    };
  }, []);

  return <QueryOnly>{children}</QueryOnly>;
}
