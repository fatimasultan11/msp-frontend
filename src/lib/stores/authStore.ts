import { create } from "zustand";
import type { AuthUser } from "@/types";
import { tokenStorage } from "@/lib/api/token-storage";

interface AuthState {
  user: AuthUser | null;
  isHydrated: boolean;
  setUser: (user: AuthUser | null) => void;
  logout: () => void;
  hydrate: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isHydrated: false,
  setUser: (user) => set({ user }),
  logout: () => {
    tokenStorage.clear();
    set({ user: null });
  },
  hydrate: () => {
    const token = tokenStorage.getAccessToken();
    const expiresAt = tokenStorage.getExpiresAt();
    if (!token || (expiresAt != null && Date.now() > expiresAt)) {
      tokenStorage.clear();
      set({ user: null, isHydrated: true });
      return;
    }
    set({ isHydrated: true });
  },
}));
