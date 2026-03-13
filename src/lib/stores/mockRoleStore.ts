"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { AppRole } from "@/types/rbac";

interface MockRoleState {
  role: AppRole;
  setRole: (role: AppRole) => void;
}

export const useMockRoleStore = create<MockRoleState>()(
  persist(
    (set) => ({
      role: "pilgrim",
      setRole: (role) => set({ role }),
    }),
    {
      name: "msp_mock_role",
    }
  )
);
